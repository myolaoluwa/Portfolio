/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "pigeon guide",
  async ({ assert, page, goto, click }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await goto("/");
    const pigeon = page.locator("button[data-pip]");
    await pigeon.waitFor();
    assert.ok(await page.evaluate(() => performance.now() >= 2990));
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [430, 932],
      [540, 940],
      [700, 900],
      [741, 850],
      [768, 1024],
      [900, 900],
      [910, 740],
      [1024, 768],
      [1280, 720],
      [1440, 900],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      const overlaps = await pigeon.evaluate((button) => {
        const r = button.getBoundingClientRect();
        return Array.from(
          document.querySelectorAll(".pitch a,.reel button,.reel a"),
        ).some((el) => {
          const a = el.getBoundingClientRect();
          return (
            a.left < r.right &&
            a.right > r.left &&
            a.top < r.bottom &&
            a.bottom > r.top
          );
        });
      });
      assert.equal(
        overlaps,
        false,
        "Pigeon must leave navigation clear at " + width,
      );
    }
    assert.equal(
      await pigeon.evaluate((el) => el.getAnimations({ subtree: true }).length),
      0,
    );
    const firstNote = await pigeon.locator("text").textContent();
    await page.locator("#pip-perch").scrollIntoViewIfNeeded();
    await page.locator("#pip-perch [data-pip]").waitFor();
    assert.notEqual(await pigeon.locator("text").textContent(), firstNote);
    assert.equal(await page.locator("#pip-perch button").count(), 1);
    assert.ok(
      await pigeon.evaluate(
        (el) => el.getBoundingClientRect().bottom <= innerHeight,
      ),
    );
    await pigeon.click();
    for (const [choice, type] of [
      ["AI automation", "AI automation"],
      ["UGC video", "UGC video"],
      ["SaaS products", "SaaS product"],
      ["Improve an existing product", "Product improvements"],
    ]) {
      await click(choice);
      const href = await page
        .getByRole("dialog")
        .getByRole("link", { name: "Start my brief" })
        .getAttribute("href");
      assert.equal(new URL(href, page.url()).searchParams.get("type"), type);
      await click("All services");
    }
    await click("Close project guide");
    await pigeon.waitFor();
    await page.evaluate(() => sessionStorage.setItem("pip-dismissed", "1"));
    await page.reload();
    await pigeon.waitFor();
    for (const [choice, name, type] of [
      ["Websites", null, "Website"],
      ["Web apps", "Portlix", "Web application"],
      ["Mobile apps", "Cashflow", "Mobile app"],
    ]) {
      await pigeon.click();
      await click(choice);
      const dialog = page.getByRole("dialog");
      if (name) {
        assert.equal(await dialog.getByRole("link", { name: "See " + name }).count(), 1);
      } else {
        assert.equal(await dialog.getByRole("link", { name: "View service details" }).getAttribute("href"), "/services/business-websites");
      }
      if (type === "Mobile app") {
        await dialog.getByRole("link", { name: "Start my brief" }).click();
        await page.locator(".suggestion").filter({ hasText: /mobile apps/i }).waitFor();
        assert.equal(await page.locator(".letter iframe").count(), 1);
      } else {
        await page.keyboard.press("Escape");
        assert.equal(
          await pigeon.evaluate((e) => e === document.activeElement),
          true,
        );
      }
    }
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
