/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")("studio premiere", async ({page, goto, click, assert})=>{
  await page.setViewportSize({width:390,height:844});
  await goto("/");
  assert.equal(await page.locator("iframe, video").count(),0);
  await page.locator(".watchReel").click();
  await page.waitForFunction(()=> document.querySelector(".studioReel video")?.currentTime > .1);
  const duration=await page.locator(".studioReel video").evaluate(v=>v.duration);
  assert.ok(duration>35 && duration<37);
  await page.keyboard.press("Escape");
  await page.locator(".studioReel video").waitFor({state:"detached"});
  for(const button of await page.locator(".switchView").all()){
    await button.click();
    assert.equal(await button.locator("..").getAttribute("data-alt"),"true");
    await button.locator("..").locator("img").evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
  }
  await click("Send an enquiry");
  assert.equal(await page.locator("#enquire .letter a").count(), 0);
  const frame=page.frameLocator("#enquire iframe");
  await frame.locator("[name=message]").waitFor();
  assert.equal(await frame.locator("[name=source]").inputValue(),"website");
  await click("Hide form");
  for(const [key,actions,pattern] of [
    ["business-websites",["Shop","Add to bag"],/1 item/],
    ["web-applications",["Record $85 sale","Pay $32 for supplies"],/473/],
    ["ai-automation",["Route to the right team","Draft a reply","Queue for review"],/Sales reviews/],
    ["mobile-apps",["Next screen","Next screen","Next screen"],/Try again/],
    ["saas-products",["Team","Review plan","Start sample trial"],/workspace is ready/],
    ["ongoing-improvements",["Before","After"],/Guest checkout/],
  ]){
    await goto("/services/"+key);
    for(const name of actions) await click(name);
    assert.match(await page.locator('[aria-label="Interactive service preview"]').innerText(),pattern);
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
