/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")("product spotlights", async ({ page, goto, assert, click, base }) => {
  const journeys = [
    ["HappyLife Chicken", ["Add Drumsticks · 1 kg", "Review basket"], "₦22,300"],
    ["CheckAm", ["Compare with source", "Read finding"], "60 seats"],
    ["Bible Rush", ["Untimed","Start challenge","Noah","Next question","Bethlehem","Next question","David","See score"], "3 of 3 correct"],
    ["Evayoung", ["Editorial", "Fri · 3 pm", "Build session brief"], "90 minutes"],
    ["Scoutly", ["Photography","Draft proposal","In 3 days","Queue follow-up"], "working hours"],
    ["Findr", ["Haircut", /^Ada Cuts/], "earlier opening"],
    ["Onyx Publishing", ["Editorial","Select this direction"], "Type first"],
    ["Kingdom Seekers", [/Call a neighbour/,/Tutor a student/], "Weekly goal reached"],
  ];
  const remote = [];
  page.on("request", req => {
    if (req.url().startsWith("https:") && new URL(req.url()).origin !== new URL(base).origin) remote.push(req.url());
  });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({width, height:width === 320 ? 568 : 844});
    await goto(width < 600 ? "/#spotlight" : "/work#spotlight");
    await page.waitForLoadState("networkidle");
    assert.equal(await page.locator("#spotlight article").count(), journeys.length);
    assert.equal(await page.locator("#spotlight video").count(), 0);
    if (width < 600) {
      await page.locator("#spotlight article").first().scrollIntoViewIfNeeded();
      await click("Next spotlight");
      await page.waitForFunction(() => document.querySelector("#spotlight article").parentElement.scrollLeft > 20);
      await click("Previous spotlight");
    }
    const modal = page.locator("#spotlight dialog");
    for (const [name, actions, end] of journeys) {
      await click("Try " + name);
      await modal.locator("[data-stage]").waitFor();
      for (const label of actions) {
        await modal.getByRole("button", {name:label,exact:typeof label === "string"}).click();
        assert.ok(await modal.evaluate(el => el.scrollWidth <= el.clientWidth + 1), name + " overflow at " + width);
      }
      assert.ok((await modal.innerText()).includes(end), name);
      await click("Restart demo");
      if (width === 390) {
        await click("Watch film");
        await page.waitForFunction(() => document.querySelector("#spotlight video")?.currentTime > .1);
        assert.ok(await modal.locator("video").evaluate(v => v.duration > 6 && v.muted));
      }
      await page.keyboard.press("Escape");
      await modal.waitFor({state:"detached"});
      if (width === 390) assert.equal(await page.locator("video").count(), 0);
    }
    console.log("Verified eight spotlight demos at", width);
  }
  assert.deepEqual(remote, []);
}).catch(e=>{ console.error(e); process.exitCode=1; });
