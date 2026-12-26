/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "website-showcase",
  async ({ assert, page, goto, click }) => {
    for (const slug of ["story", "bookforge", "pj-ray", "edmund-katso"]) {
      await goto("/work/" + slug);
      const image = page.locator(".siteCapture img");
      await image.evaluate((img) => img.decode());
      await click("Mobile");
      await image.evaluate((img) => img.decode());
      assert.ok(
        await image.evaluate((img) => img.naturalHeight > img.naturalWidth),
      );
      await click("Desktop");
      assert.ok((await page.locator(".journey h3").count()) === 3);
    }
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
