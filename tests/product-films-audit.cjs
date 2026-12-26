/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "SaaS films",
  async ({ page, goto, assert }) => {
    for (const [route, width, count] of [
      ["/", 390, 2],
      ["/services/saas-products", 1440, 2],
      ["/work", 320, 2],
      ["/work/cashflow", 390, 1],
    ]) {
      await page.setViewportSize({ width, height: 860 });
      await goto(route);
      const films = page.locator("#films");
      assert.equal(await films.locator("video").count(), 0);
      assert.equal(await films.locator("button").count(), count);
      for (const product of ["Cashflow", "Nomi"].slice(0, count)) {
        await films
          .getByRole("button", { name: new RegExp("Play " + product) })
          .click();
        const player = films.locator("video");
        await page.waitForFunction(
          () => document.querySelector("#films video")?.currentTime > 0.05,
        );
        assert.equal(await player.count(), 1);
        const duration = await player.evaluate((el) => {
          el.pause();
          el.textTracks[0].mode = "showing";
          el.currentTime = el.duration - 7;
          return Math.round(el.duration);
        });
        assert.equal(duration, product === "Nomi" ? 173 : 50);
        await page.waitForFunction(() => {
          const v = document.querySelector("#films video");
          return !v.seeking && v.textTracks[0].cues?.length > 0;
        });
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
      }
    }
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
