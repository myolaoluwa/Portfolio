/* eslint-disable @typescript-eslint/no-require-imports -- Standalone local/CI browser audit. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://localhost:3000';
const path = '/insights/business-growth-checklist';
(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const thirdParty = [], errors = [];
      page.on('request', request => { if (request.url().includes('sibforms.com') || request.url().includes('challenges.cloudflare.com') || request.url().includes('umami.is/api/send')) thirdParty.push(request.url()); });
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + '/insights');
      await page.getByRole('link', { name: /Use the free checklist/ }).click();
      await page.waitForURL(base + path);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, width + 'px overflow');
      const pdf = page.getByRole('link', { name: /Download the PDF/ });
      assert.equal(await pdf.getAttribute('href'), '/resources/business-growth-checklist.pdf');
      const result = await page.request.get(base + '/resources/business-growth-checklist.pdf');
      assert.equal(result.status(), 200);
      assert.match(result.headers()['content-type'], /application\/pdf/);
      assert.equal((await result.body()).subarray(0, 5).toString(), '%PDF-');
      await page.getByRole('link', { name: /Start the free check/ }).click();
      assert.equal(await page.getByRole('radio').count(), 20);
      const options = page.locator('fieldset label');
      for (let i = 0; i < 10; i++) await options.nth(i * 2 + (i === 0 ? 1 : 0)).click();
      await page.getByRole('status').filter({ hasText: '10 of 10 answered' }).waitFor();
      assert.equal(await page.getByText('9 ready', { exact: true }).count(), 1);
      assert.equal(await page.getByText(/Suggested starting point: Clarify your main offer/).count(), 1);
      await page.getByRole('button', { name: /Reset answers/ }).click();
      assert.equal(await page.getByText('0 of 10 answered', {exact:true}).count(), 1);
      assert.equal(await page.getByRole('radio', { checked: true }).count(), 0);
      const join = page.getByRole('link', {name: /Join Growth Notes/});
      assert.match(await join.getAttribute('href'), /^https:\/\/2d939716\.sibforms\.com\/serve\//);
      assert.equal(await page.locator('main form, main iframe').count(), 0);
      assert.deepEqual(thirdParty, [], 'No Brevo, Turnstile or Umami requests before explicit click');
      assert.equal(await page.getByRole('complementary', { name: 'Optional checklist analytics' }).count(), 0, 'Analytics remain off in default local/CI build');
      assert.deepEqual(errors, []);
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const issues = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(item => ({ id:item.id, nodes:item.nodes.map(n=>n.target) })));
      assert.deepEqual(issues, [], JSON.stringify(issues));
      if (process.env.AUDIT_SCREENSHOTS && [390,1440].includes(width)) await page.screenshot({path:process.env.AUDIT_SCREENSHOTS + '/growth-' + width + '.png',fullPage:true});
      await page.close();
      console.log('PASS Growth checklist '+width+'px: PDF, interaction, reset, signup link, privacy and accessibility');
    }
    const page = await browser.newPage({ javaScriptEnabled:false });
    await page.goto(base+path);
    assert.equal(await page.getByRole('link', { name: /Download the PDF/ }).count(),1);
    assert.equal(await page.getByRole('link', { name: /Join Growth Notes/ }).count(),1);
    assert.equal(await page.getByRole('radio').count(),20);
    await page.close();
    console.log('PASS Growth checklist content, download and signup navigation without JavaScript');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
