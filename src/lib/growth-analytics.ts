import { privacySignalEnabled } from "./analytics";

// Separate from the previously disabled, site-wide telemetry. This preference
// cannot be inferred from the old portfolio preference or newsletter consent.
export const growthAnalyticsChoiceKey = "delightech.growth-analytics-choice";
export const growthChecklistPath = "/insights/business-growth-checklist";
export const growthCampaign = "growth_notes_30day" as const;
const sources = [
  "instagram", "tiktok", "facebook", "linkedin", "reddit", "whatsapp",
  "partner", "newsletter", "google", "direct", "unknown",
] as const;
export type GrowthSource = typeof sources[number];
const events = [
  "growth_checklist_view", "growth_pdf_click", "growth_signup_click", "growth_enquiry_click",
] as const;
export type GrowthEvent = typeof events[number];

export function growthAnalyticsConfiguration() {
  if (process.env.NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED !== "true") return null;
  const endpoint = process.env.NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL;
  const website = process.env.NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID;
  // The existing approved account is Umami Cloud; fail closed if the
  // configuration is absent or points anywhere except its documented endpoints.
  if (endpoint !== "https://gateway.umami.is/api/send" ||
      !website || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(website)) return null;
  return { endpoint, website };
}

export function growthAnalyticsAvailable() {
  return Boolean(
    growthAnalyticsConfiguration() &&
    typeof window !== "undefined" &&
    ["delightech.net", "www.delightech.net"].includes(window.location.hostname) &&
    window.location.pathname.replace(/\/$/, "") === growthChecklistPath &&
    !privacySignalEnabled(),
  );
}

type Attribution = { source: GrowthSource; campaign?: typeof growthCampaign };

export function growthAttribution(search: string, referrer: string): Attribution {
  // Read only the two recognized UTM parameters. Never store or emit the URL,
  // raw query string or referrer, nor arbitrary campaign/medium values.
  const params = new URLSearchParams(search);
  const explicitSources = params.getAll("utm_source");
  const tag = explicitSources.length === 1 ? explicitSources[0].toLowerCase() : "";
  const explicitCampaign = params.getAll("utm_campaign");
  const campaign = explicitCampaign.length === 1 && explicitCampaign[0] === growthCampaign
    ? growthCampaign : undefined;
  let source: GrowthSource = "unknown";
  if (explicitSources.length) {
    source = (sources as readonly string[]).includes(tag) ? tag as GrowthSource : "unknown";
  } else if (!referrer) {
    source = "direct";
  } else {
    try {
      const url = new URL(referrer);
      if (url.protocol !== "https:" && url.protocol !== "http:") return {source};
      const host = url.hostname.toLowerCase();
      const matches = (domain: string) => host === domain || host.endsWith("." + domain);
      if (matches("instagram.com")) source = "instagram";
      else if (matches("tiktok.com")) source = "tiktok";
      else if (matches("facebook.com") || matches("fb.com")) source = "facebook";
      else if (matches("linkedin.com") || matches("lnkd.in")) source = "linkedin";
      else if (matches("reddit.com") || matches("redd.it")) source = "reddit";
      else if (matches("whatsapp.com") || matches("wa.me")) source = "whatsapp";
      else if (matches("google.com") || matches("google.co.uk") || matches("google.com.ng") ||
               matches("google.ca") || matches("google.com.au") || matches("google.ie") ||
               matches("google.co.nz") || matches("google.ae") || matches("google.com.sg") ||
               matches("google.de") || matches("google.nl")) source = "google";
    } catch { /* Unrecognized/malformed referrers remain unknown. */ }
  }
  return campaign ? { source, campaign } : { source };
}

export function trackGrowthEvent(name: GrowthEvent | string): boolean {
  const config = growthAnalyticsConfiguration();
  if (!config || !growthAnalyticsAvailable() || !(events as readonly string[]).includes(name)) return false;
  try {
    if (localStorage.getItem(growthAnalyticsChoiceKey) !== "granted") return false;
  } catch {
    return false;
  }
  // Provider receives ordinary browser network info. No client IDs, emails,
  // form contents, checklist answers, precise referrer or arbitrary page URLs.
  const data = growthAttribution(window.location.search, document.referrer);
  void fetch(config.endpoint, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "event",
      payload: {
        website: config.website,
        hostname: window.location.hostname,
        url: growthChecklistPath,
        name,
        data,
      },
    }),
  }).catch(() => { /* Measurement never blocks resource access. */ });
  return true; // attempted, not confirmed delivery
}
