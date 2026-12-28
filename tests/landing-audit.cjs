/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "landing",
  async ({ assert, page, goto, click }) => {
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [393, 740],
      [390, 844],
      [430, 932],
      [540, 940],
      [700, 900],
      [768, 1024],
      [1024, 768],
      [1440, 900],
      [1920, 1080],
      [844, 390],
      [667, 375],
    ]) {
      await page.setViewportSize({ width, height });
      await goto("/");
      assert.equal(await page.locator("#work .projectSummary b:visible").count(), 4);
      if (width === 667) {
        await click("Open menu");
        await page.getByRole("link", { name: "Process", exact: true }).click();
        await page.waitForURL("**/#process");
        await page.waitForFunction(() => document.querySelector("#process").getBoundingClientRect().top < innerHeight);
        await goto("/");
      }
      assert.equal(await page.locator(".hero .controls").count(), 0);
      assert.equal(await page.locator(".hero .watchReel:visible").count(), 1);
      const backdrop = new URL(await page.locator(".hero .backdrop").getAttribute("src"), page.url());
      assert.equal(backdrop.searchParams.get("url") ?? backdrop.pathname, "/media/above.webp");
      if (width <= 900) {
        await click("Open menu");
        await page.keyboard.press("Escape");
        assert.equal(
          await page.locator("#toggle").getAttribute("aria-expanded"),
          "false",
        );
      }
      await page.locator(".pitch .outline").click();
      await page.waitForURL("**/#work");
      assert.equal(await page.locator("#work .tile").count(), 3);
      assert.equal(await page.locator("#work > a:not(.indexLink), #work .workHeading a, #work .filmLinks, #work > .row a").count(), 0);
      assert.deepEqual(
        await page.locator("#work .caption:has(.ownership) h3").allTextContents(),
        ["Cashflow", "Portlix"],
      );
      for (const button of await page.locator("#work .switchView").all()) {
        assert.ok(await button.evaluate((el) => {
          const button = el.getBoundingClientRect();
          const preview = el.parentElement.querySelector(".artLink").getBoundingClientRect();
          return button.height >= 44 && button.top >= preview.bottom - 0.5;
        }), `Preview control overlaps the project or is too short at ${width}px`);
      }
      assert.equal(
        await page
          .locator('#work #ugc button[aria-label^="Play Vellune"]')
          .count(),
        1,
      );
      assert.equal(await page.locator("#ugc").count(), 1);
      if (width === 390)
        assert.ok(
          await page
            .locator("#services")
            .evaluate((e) => e.offsetTop < innerHeight * 5),
        );
    }
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
