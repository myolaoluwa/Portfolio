/* eslint-disable @typescript-eslint/no-require-imports -- Local analytics-disabled regression audit. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    for (const choice of [null, 'denied', 'granted']) {
      const context = await browser.newContext({ viewport: { width: 393, height: 740 }, reducedMotion: 'reduce' });
      await context.addInitScript(value => {
        if (value && localStorage.getItem('delightech.analytics-choice') === null)
          localStorage.setItem('delightech.analytics-choice', value);
      }, choice);
      const requests = [];
      // Never send test records to the actual provider.
      await context.route('**/api/send', async route => {
        requests.push(route.request().postDataJSON());
        await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
      });
      const page = await context.newPage();
      await page.goto(base, { waitUntil: 'networkidle' });
      const configured = await page.getByRole('button', { name: /Analytics preferences|Allow analytics/ }).count() > 0;
      assert.equal(configured, false, 'Analytics UI must not be mounted');
      assert.equal(await page.locator('script[src*="umami"]').count(), 0, 'No external tracker script');
      await page.locator('.pitch .outline').click();
      for (const route of ['/work/cashflow', '/services/business-websites', '/privacy', '/']) {
        await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
        assert.equal(await page.getByRole('button', { name: /Analytics preferences|Allow analytics/ }).count(), 0);
      }
      await page.reload({ waitUntil: 'networkidle' });
      assert.equal(requests.length, 0, 'No collection, including previously granted consent');
      console.log(`PASS analytics disabled across navigation/reload: ${choice ?? 'no saved choice'}`);
      await context.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
