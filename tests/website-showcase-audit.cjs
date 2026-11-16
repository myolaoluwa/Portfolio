/* eslint-disable @typescript-eslint/no-require-imports -- Local browser audit; never writes real analytics. */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await page.route('**/api/send', route => route.abort());
      await page.addInitScript(() => localStorage.setItem('delightech.analytics-choice', 'denied'));
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base);
      const section = page.locator('#websites');
      await section.scrollIntoViewIfNeeded();
      assert.equal(await section.locator('[data-website-project]').count(), 2);
      const expected = { 'edmund-katso': 'https://www.edmundspencerkatso.com/', 'pj-ray': 'https://comonline.vercel.app/' };
      for (const [id, url] of Object.entries(expected)) {
        const card = page.locator(`[data-website-project="${id}"]`);
        await card.scrollIntoViewIfNeeded();
        await page.waitForFunction(project => [...document.querySelectorAll(`[data-website-project="${project}"] img`)].every(img => img.complete && img.naturalWidth > 0), id);
        assert.equal(await card.locator('img').count(), 2);
        for (const link of await card.locator('a').all()) {
          assert.equal(await link.getAttribute('href'), url);
          assert.equal(await link.getAttribute('target'), '_blank');
          assert.match(await link.getAttribute('rel'), /noopener/);
          await link.click({ trial: true });
        }
      }
      const categories = page.getByRole('navigation', { name: 'Selected work categories' });
      for (const link of await categories.locator('a').all()) {
        const target = await link.getAttribute('href');
        assert.equal(await page.locator(target).count(), 1);
        await link.click();
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.equal(await page.locator('#work .featured-project').count(), 5, 'Existing app projects remain');
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => (await window.axe.run('#websites', { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(item => item.id));
      assert.deepEqual(violations, []);
      assert.deepEqual(errors, []);
      if (process.env.AUDIT_SCREENSHOTS) {
        // Section-only review image: omit fixed site chrome, which otherwise
        // appears halfway through an element taller than the viewport.
        const chrome = await page.addStyleTag({ content: '.site-header, .reading-progress, .keyboard-skip { visibility: hidden !important; }' });
        await section.screenshot({ path: `${process.env.AUDIT_SCREENSHOTS}/website-showcase-${width}.png` });
        await chrome.evaluate(element => element.remove());
      }
      await page.goto(`${base}/services/business-websites`);
      assert.equal(await page.locator('a[href="/#website-edmund-katso"]').count(), 1);
      assert.equal(await page.locator('a[href="/#website-pj-ray"]').count(), 1);
      console.log(`PASS websites ${width}px: real previews, category anchors, external links, retained apps, axe A/AA and service proof`);
      await page.close();
    }
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(base);
    assert.match(await page.locator('#websites').innerText(), /Edmund Spencer Katso/);
    assert.match(await page.locator('#websites').innerText(), /P.J. Ray/);
    assert.equal(await page.locator('#websites a[href="https://www.edmundspencerkatso.com/"]').count(), 2);
    console.log('PASS author website showcase remains readable and linked without JavaScript');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
