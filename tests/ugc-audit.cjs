/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "product UGC",
  async ({ page, goto, assert }) => {
    for (const [route, width] of [
      ["/services/ugc-video", 1440],
      ["/work", 320],
      ["/", 390],
    ]) {
      await page.setViewportSize({ width, height: 844 });
      await goto(route);
      const film = page.locator("#ugc");
      assert.equal(await film.getByRole("button", { name: /Product reveal|Texture|Application/ }).count(), 0);
      assert.equal(await film.locator("video").count(), 0);
      if (route === "/") {
        await page.getByRole("button", { name: /Play Cashflow/ }).click();
        await page.waitForFunction(
          () => document.querySelector("#films video")?.currentTime > 0,
        );
      }
      await film.getByRole("button", { name: /Play Vellune/ }).click();
      await page.waitForFunction(
        () => document.querySelector("#ugc video")?.currentTime > 0,
      );
      if (route === "/")
        assert.ok(
          await page.locator("#films video").evaluate((el) => el.paused),
        );
      const video = film.locator("video");
      assert.equal(await video.evaluate((el) => Math.round(el.duration)), 40);
      await video.evaluate((el) => (el.textTracks[0].mode = "showing"));
      await page.waitForFunction(
        () =>
          document.querySelector("#ugc video").textTracks[0].cues?.length ===
          15,
      );
      assert.equal(await video.evaluate((el) => el.controls), true);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
      await film.getByRole("link", { name: /Plan a product video/ }).click();
      await page.waitForURL("**/start?*");
      await page.locator(".suggestion").filter({ hasText: /UGC/i }).waitFor();
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
