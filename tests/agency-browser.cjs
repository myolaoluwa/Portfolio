/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const base = process.env.BASE_URL || "http://localhost:3000";
const engine = process.env.BROWSER_ENGINE || "chromium";
module.exports = async function audit(name, check) {
  const browser = await require(process.env.PLAYWRIGHT_MODULE || "playwright")[
    engine
  ].launch({
    headless: true,
    ...(engine === "chromium" && process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {}),
  });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const goto = async (path) => {
      await page.goto(base + path);
      await page.waitForSelector("main");
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        false,
        path,
      );
    };
    const click = (label) =>
      page.getByRole("button", { name: label, exact: true }).click();
    await check({ browser, page, goto, click, assert, base });
    assert.deepEqual(errors, []);
    console.log("PASS", name);
  } finally {
    await browser.close();
  }
};
