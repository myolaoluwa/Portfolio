/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "proof",
  async ({ assert, page, goto, click }) => {
    await goto("/work");
    for (const [label, n] of [
      ["Apps", 3],
      ["Agency websites", 2],
      ["Author websites", 2],
      ["All", 7],
    ]) {
      await click(label);
      assert.equal(await page.locator(".tile").count(), n);
    }
    await goto("/work/portlix");
    for (const label of [
      "Find a client",
      "Look up the work",
      "Close the loop",
    ]) {
      await click(label);
      assert.equal(await page.locator(".tour h2").innerText(), label);
      await page.locator(".tour img").evaluate((img) => img.decode());
    }
    await goto("/work/oracle");
    await click("Filter by volume");
    await click("Inspect alert");
    assert.match(await page.locator(".console").innerText(), /124k/);
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
