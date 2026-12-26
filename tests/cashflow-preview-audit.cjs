/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "cashflow-preview",
  async ({ assert, page, goto, click }) => {
    await goto("/work/cashflow");
    for (const [name, file] of [
      ["Dashboard", "dashboard"],
      ["Dark mode", "night"],
      ["Android", "books"],
      ["Entries", "entry"],
      ["Reports", "reports"],
    ]) {
      await click(name);
      const screen = page.locator(".captureFrame img");
      await screen.evaluate((img) => img.decode());
      assert.equal(
        await screen.getAttribute("src"),
        "/media/cash-current-" + file + ".webp",
      );
    }
    const balance = () => page.locator(".console strong").innerText();
    assert.equal(await balance(), "$420.00");
    await click("Record $85 sale");
    assert.equal(await balance(), "$505.00");
    await click("Pay $32 for supplies");
    assert.equal(await balance(), "$473.00");
    await click("Previous step");
    assert.equal(await balance(), "$505.00");
    await click("Pay $32 for supplies");
    await click("Start again");
    assert.equal(await balance(), "$420.00");
    assert.ok(
      await page.locator('a[href^="https://play.google.com/"]').count(),
    );
    await page.getByRole("link", { name: "Plan a similar app" }).click();
    await page.locator(".suggestion").filter({ hasText: "Cashflow" }).waitFor();
    assert.equal(await page.locator(".letter iframe").getAttribute("src"),
      "https://portlix.site/e/delightech/embed");
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
