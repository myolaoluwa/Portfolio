/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "usability",
  async ({ assert, page, goto, base, browser }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await goto("/start");
    const embed = "https://portlix.site/e/delightech/embed";
    assert.equal(await page.locator(".letter iframe").getAttribute("src"), embed);
    assert.equal(await page.locator(".letter a").count(), 0);
    assert.equal(await page.locator(".address a").getAttribute("href"),
      "mailto:hello@delightech.net");
    const form = page.frameLocator(".letter iframe").locator("form");
    await form.getByRole("button", { name: "Send enquiry" }).waitFor();
    assert.deepEqual(await form.locator(":required").evaluateAll(
      fields => fields.map(field => field.name)), ["name", "email", "message"]);
    assert.equal(await form.locator("[name=source]").inputValue(), "website");
    for (const path of [
      "/",
      "/work/portlix",
      "/services/web-applications",
      "/privacy",
      "/start",
    ]) {
      await goto(path);
      await page.addStyleTag({ content: "html{font-size:200%}" });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        path,
      );
    }
    const plain = await browser.newPage({ javaScriptEnabled: false });
    await plain.goto(base);
    assert.equal(await plain.locator(".offer").count(), 7);
    await plain.locator("summary").first().click();
    assert.ok(await plain.locator("details[open]").count());
    await plain.goto(base + "/start");
    assert.equal(await plain.locator(".letter iframe").getAttribute("src"), embed);
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
