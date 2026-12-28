/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "studio",
  async ({ page, goto, click, assert, base }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await goto("/");
    for (const name of [
      "AI automation demo",
      "UGC storyboard",
    ]) {
      await click(name);
      await page.locator("#labs .split .filters button").last().click();
      const step = page.locator(".sim button");
      for (let i = 0; i < 3; i++) await step.click();
      assert.match(await step.innerText(), /Try again/);
      await step.click();
    }
    await page
      .locator("#pip-perch")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.locator('[data-pip]').click();
    await click("Websites");
    await page.locator("dialog select").selectOption("1");
    await page.getByRole("link", { name: "Start my brief" }).click();
    await page.waitForURL("**/start?*");
    await page.locator(".suggestion").filter({ hasText: /Redesign my existing website/ }).waitFor();
    await click("Copy opening line");
    await page.locator(".suggestion span").filter({ hasText: /Copied|Select/ }).waitFor();
    assert.equal(await page.locator(".letter iframe").getAttribute("src"),
      "https://portlix.site/e/delightech/embed");
    for (const slug of ["story", "bookforge", "pj-ray", "edmund-katso"]) {
      await goto("/work/" + slug);
      assert.equal(await page.locator(".reader").count(), 0);
      assert.equal(await page.locator(".siteCapture img").count(), 1);
      assert.equal(await page.locator('a[href="#experience"]').count(), 0);
    }
    await goto("/work/portlix");
    await click("Play tour");
    await page.waitForSelector(".steps button:nth-child(2)[aria-pressed=true]");
    await click("Pause tour");
    await goto("/work/cashflow");
    await click("Record $85 sale");
    await click("Pay $32 for supplies");
    assert.match(await page.locator(".console").innerText(), /473/);
    assert.equal(
      (await page.request.get(base + "/DelighTech.pdf")).status(),
      200,
    );
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
