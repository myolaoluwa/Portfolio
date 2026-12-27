/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "mobile-loading",
  async ({ assert, page, goto }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await goto("/");
    await page.waitForLoadState("networkidle");
    assert.ok(
      await page
        .locator("#work .pair .phone img")
        .evaluateAll(
          (list) =>
            list.length === 2 && list.every((img) => img.loading === "lazy"),
        ),
    );
    assert.ok(
      await page.locator(".backdrop").evaluate((img) => img.naturalWidth > 0),
    );
    assert.equal(await page.locator("video").count(), 0);
    assert.deepEqual(
      await page.evaluate(() =>
        performance.getEntriesByType("resource")
          .filter((r) => /\/(perch|pavilion|myolaoluwa-studio)\.webp$|\.mp4$|portlix\.site\/e\//.test(r.name))
          .map((r) => r.name),
      ),
      [],
    );
    assert.ok(
      await page.evaluate(
        () =>
          performance
            .getEntriesByType("resource")
            .filter((r) => r.initiatorType === "img")
            .reduce((n, r) => n + r.transferSize, 0) < 650000,
      ),
    );
    for (const selector of ["#work .pair", ".pine", ".studioHome"]) {
      const section = page.locator(selector).first();
      await section.scrollIntoViewIfNeeded();
      const pictures = section.locator("img");
      await pictures.first().waitFor({ state: "attached" });
      await pictures.evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
    }
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
