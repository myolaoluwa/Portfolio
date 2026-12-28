/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "website-showcase",
  async ({ assert, page, goto, click }) => {
    const sites = {
      story: "https://the-story-house-delta.vercel.app/",
      bookforge: "https://bookforge.ink/",
      "pj-ray": "https://comonline.vercel.app/",
      "edmund-katso": "https://www.edmundspencerkatso.com/",
    };
    for (const [slug, url] of Object.entries(sites)) {
      await goto("/work/" + slug);
      const visit = page.getByRole("link", { name: "Visit live website" });
      assert.equal(await visit.getAttribute("href"), url);
      assert.equal(await visit.getAttribute("target"), "_blank");
      assert.equal(await page.locator(`a[href="/start?project=${slug}"]`).count(), 1);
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
