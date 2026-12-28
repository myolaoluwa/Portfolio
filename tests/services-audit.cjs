/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")("services", async ({ assert, page, goto }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await goto("/");
    const links = await page
      .locator(".offer")
      .evaluateAll((list) => list.map((e) => e.getAttribute("href")));
    assert.equal(links.length, 7);
    for (const path of links) {
      await goto(path);
      assert.doesNotMatch(await page.locator("main").innerText(), /Important boundaries|What we plan together|What to include in your brief|What we can create|Decisions that shape/i);
      if (path.endsWith("/business-websites")) {
        assert.equal(await page.locator('[aria-label="Interactive service preview"]').count(), 0);
        assert.match(await page.locator("h1").innerText(), /website/i);
      }
      assert.ok(await page.locator('main a[href^="/start?type="]').count());
      assert.ok(await page.locator('main a[href^="/work/"]').count());
      await page.locator("details summary").first().click();
      assert.ok(await page.locator("details[open]").count());
    }
  }
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
