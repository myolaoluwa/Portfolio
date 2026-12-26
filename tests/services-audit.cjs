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
