import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import nodePath from "node:path";

function moduleFrom(path) {
  const context = { exports: {}, URL, process: { env: {} }, require: name => {
    assert.ok(name.startsWith("."), "Only local data modules are loaded by this test");
    return moduleFrom(nodePath.resolve(nodePath.dirname(path), `${name}.ts`));
  } };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, context);
  return context.exports;
}

test("team identities need verification, permission and complete public fields", () => {
  const team = moduleFrom("src/lib/studio-team.ts");
  const member = { id: "sample", name: "Test Person", role: "Test Role", verified: true, publication: "approved" };
  assert.equal(team.getPublishedTeam([member]).length, 1);
  for (const override of [{ verified: false }, { publication: "draft" }, { name: " " }, { role: "" }, { id: "" }]) {
    assert.equal(team.getPublishedTeam([{ ...member, ...override }]).length, 0);
  }
  assert.equal(team.getPublishedTeam().length, 1);
  assert.equal(team.getPublishedTeam()[0].name, "Olaoluwa Moshood");
});


test("Projects have valid destinations and published visuals",()=>{
 const {projects,storeUrl}=moduleFrom("src/lib/projects.ts")
 assert.equal(projects.length,7)
 assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length)
 for(const p of projects){
   if(p.url)assert.equal(new URL(p.url).protocol,"https:")
   if(p.image)assert.ok(fs.existsSync("public/media/"+p.image+".webp"))
 }
 assert.equal(storeUrl,"https://play.google.com/store/apps/details?id=biz.cashflowapp.mobile")
 assert.equal(projects.find(p=>p.slug==="cashflow").url,"https://www.cashflowapp.biz")
})
