import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function setup() {
  const requests = [];
  const storage = new Map();
  const context = {
    exports: {}, process: { env: {} }, URL, URLSearchParams,
    navigator: {}, document: { referrer: "https://www.linkedin.com/in/private/profile?private=email" },
    localStorage: { getItem: key => storage.get(key) },
    window: { location: {
      hostname: "delightech.net", pathname: "/insights/business-growth-checklist",
      search: "?utm_source=linkedin&utm_medium=organic&utm_campaign=growth_notes_30day&email=private@example.com",
    } },
    fetch: (...args) => { requests.push(args); return Promise.resolve({}); },
  };
  const compile = path => ts.transpileModule(fs.readFileSync(path, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  vm.runInNewContext(compile("src/lib/analytics.ts"), context);
  const oldApi = context.exports;
  context.exports = {};
  context.require = name => { assert.equal(name, "./analytics"); return oldApi; };
  vm.runInNewContext(compile("src/lib/growth-analytics.ts"), context);
  const configure = () => {
    context.process.env = {
      NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED: "true",
      NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL: "https://gateway.umami.is/api/send",
      NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID: "12345678-1234-1234-1234-123456789abc",
    };
  };
  return { api: context.exports, oldApi, requests, storage, context, configure };
}

test("Growth metrics require independent explicit enablement and consent", () => {
  const f = setup();
  f.storage.set(f.api.growthAnalyticsChoiceKey, "granted");
  assert.equal(f.api.trackGrowthEvent("growth_checklist_view"), false);
  f.configure();
  f.storage.delete(f.api.growthAnalyticsChoiceKey);
  f.storage.set(f.oldApi.analyticsChoiceKey, "granted");
  assert.equal(f.api.trackGrowthEvent("growth_checklist_view"), false);
  assert.equal(f.requests.length, 0);
  f.storage.set(f.api.growthAnalyticsChoiceKey, "granted");
  for (const event of ["growth_checklist_view", "growth_pdf_click", "growth_signup_click", "growth_enquiry_click"]) assert.equal(f.api.trackGrowthEvent(event), true);
  assert.equal(f.requests.length, 4);
  const expected = {
    website: "12345678-1234-1234-1234-123456789abc", hostname: "delightech.net", url: f.api.growthChecklistPath,
    name: "growth_checklist_view", data: { source: "linkedin", campaign: "growth_notes_30day" },
  };
  const [endpoint, request] = f.requests[0];
  assert.equal(endpoint, "https://gateway.umami.is/api/send");
  assert.equal(request.credentials, "omit");
  assert.equal(request.referrerPolicy, "no-referrer");
  assert.equal(request.keepalive, true);
  assert.deepEqual(JSON.parse(request.body).payload, expected);
  assert.doesNotMatch(request.body, /private|email|utm_|referrer|visitorId/i);
});

test("Allowlisted source and campaign cannot leak raw URL values", () => {
  const { api } = setup();
  const source = (search, referrer = "") => JSON.parse(JSON.stringify(api.growthAttribution(search, referrer)));
  for (const label of ["instagram","tiktok","facebook","linkedin","reddit","whatsapp","partner","newsletter","google","direct","unknown"]) {
    assert.deepEqual(source("?utm_source="+label+"&utm_campaign=growth_notes_30day"), { source: label, campaign: "growth_notes_30day" });
  }
  assert.deepEqual(source("?utm_source=private%40example.com&utm_campaign=customer-private"), { source: "unknown" });
  assert.deepEqual(source("?utm_source=facebook&utm_source=private"), { source: "unknown" });
  assert.deepEqual(source("?utm_campaign=growth_notes_30day&utm_campaign=private"), { source: "direct" });
  assert.deepEqual(source("", "https://l.instagram.com/private?email=secret"), { source: "instagram" });
  assert.deepEqual(source("", "https://www.google.com.ng/private"), { source: "google" });
  assert.deepEqual(source("", "https://www.google.com.fake.example/"), { source: "unknown" });
  assert.deepEqual(source("", "https://delightech.net/insights?private=email"), { source: "unknown" });
  assert.deepEqual(source("", ""), { source: "direct" });
});

test("Default off, privacy signals, route and host boundaries, unapproved event and endpoint", () => {
  const f = setup(); f.configure(); f.storage.set(f.api.growthAnalyticsChoiceKey, "granted");
  f.context.process.env.NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED = "false";
  assert.equal(f.api.trackGrowthEvent("growth_pdf_click"), false);
  f.configure();
  for (const endpoint of ["https://another.example/api/send","https://gateway.umami.is/api/send?email=x","http://gateway.umami.is/api/send"]) {
    f.context.process.env.NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL = endpoint;
    assert.equal(f.api.trackGrowthEvent("growth_pdf_click"), false);
  }
  f.configure();
  f.context.window.location.hostname = "preview.delightech.net";
  assert.equal(f.api.trackGrowthEvent("growth_enquiry_click"), false);
  f.context.window.location.hostname = "delightech.net";
  f.context.window.location.pathname = "/";
  assert.equal(f.api.trackGrowthEvent("growth_checklist_view"), false);
  f.context.window.location.pathname = f.api.growthChecklistPath;
  assert.equal(f.api.trackGrowthEvent("email:private"), false);
  f.context.navigator.globalPrivacyControl = true;
  assert.equal(f.api.trackGrowthEvent("growth_signup_click"), false);
  delete f.context.navigator.globalPrivacyControl; f.context.navigator.doNotTrack = "1";
  assert.equal(f.api.trackGrowthEvent("growth_signup_click"), false);
  delete f.context.navigator.doNotTrack;
  f.storage.set(f.api.growthAnalyticsChoiceKey, "denied");
  assert.equal(f.api.trackGrowthEvent("growth_pdf_click"), false);
  f.context.localStorage.getItem = () => { throw Error("Storage blocked"); };
  assert.equal(f.api.trackGrowthEvent("growth_pdf_click"), false);
  assert.equal(f.requests.length, 0);
});

test("Failed requests do not interrupt access or trigger retries", async () => {
  const f=setup(); f.configure(); f.storage.set(f.api.growthAnalyticsChoiceKey, "granted");
  let attempts=0;
  f.context.fetch = () => { attempts++; return Promise.reject(Error("offline")); };
  assert.doesNotThrow(() => f.api.trackGrowthEvent("growth_pdf_click"));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(attempts, 1);
});

test("Approved public build config activates exclusively for Vercel production and permits rollback", () => {
  const context = { exports: {} };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync("src/lib/growth-analytics-build.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
  const cfg = context.exports.growthAnalyticsBuildEnv;
  for (const env of [{}, { VERCEL_ENV: "preview" }, { VERCEL_ENV: "development" }, { VERCEL_ENV: "unknown" }, { VERCEL_ENV: "production", GROWTH_ANALYTICS_ENABLED: "false" }]) {
    const result = cfg({ ...env, NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED: "true", NEXT_PUBLIC_ANALYTICS_WEBSITE_ID: "legacy" });
    assert.equal(result.NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED, "false");
    assert.equal(result.NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL, "");
    assert.equal(result.NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID, "");
  }
  const production = cfg({ VERCEL_ENV: "production" });
  assert.deepEqual(JSON.parse(JSON.stringify(production)), {
    NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED: "true",
    NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL: "https://gateway.umami.is/api/send",
    NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID: "fa1e6bcc-7093-414f-aba2-1f2c30d88160",
  });
  const f = setup();
  f.context.process.env = { NEXT_PUBLIC_ANALYTICS_COLLECT_URL: production.NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL, NEXT_PUBLIC_ANALYTICS_WEBSITE_ID: production.NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID };
  f.storage.set(f.api.growthAnalyticsChoiceKey, "granted");
  assert.equal(f.api.trackGrowthEvent("growth_checklist_view"), false);
  f.context.process.env = production;
  assert.equal(f.oldApi.analyticsConfiguration(), null);
  assert.equal(f.api.trackGrowthEvent("growth_checklist_view"), true);
  assert.equal(f.requests.length, 1);
});
