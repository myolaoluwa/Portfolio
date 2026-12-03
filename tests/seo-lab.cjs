/* eslint-disable @typescript-eslint/no-require-imports -- Repeatable diagnostic, not field CWV. */
const fs = require('node:fs');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  const samples = [];
  try {
    for (let run = 0; run < 3; run++) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.route('**/api/send', route => route.abort());
      await page.addInitScript(() => {
        window.seoLab = { lcp: 0, cls: 0 };
        new PerformanceObserver(list => { for (const e of list.getEntries()) window.seoLab.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
        let sessionStart = 0, sessionLast = 0, sessionScore = 0;
        new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) {
          if (e.startTime - sessionLast > 1000 || e.startTime - sessionStart > 5000) { sessionStart = e.startTime; sessionScore = 0; }
          sessionLast = e.startTime; sessionScore += e.value;
          window.seoLab.cls = Math.max(window.seoLab.cls, sessionScore);
        } }).observe({ type: 'layout-shift', buffered: true });
      });
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 3 * 1024 * 1024 / 8, uploadThroughput: 1 * 1024 * 1024 / 8 });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await page.goto(process.env.BASE_URL || 'http://localhost:3122');
      await page.waitForTimeout(6000);
      const sample = await page.evaluate(() => ({ ...window.seoLab,
        ttfb: performance.getEntriesByType('navigation')[0].responseStart,
        transferred: performance.getEntriesByType('resource').reduce((n, r) => n + r.transferSize, 0),
        javascriptBytes: performance.getEntriesByType('resource').filter(r => /\.js(?:\?|$)/.test(r.name)).reduce((n, r) => n + r.transferSize, 0),
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      samples.push(sample);
      if (run === 0 && process.env.SEO_SCREENSHOT) await page.screenshot({ path: process.env.SEO_SCREENSHOT });
      await context.close();
    }
    const median = key => samples.map(s => s[key]).sort((a,b) => a-b)[1];
    const report = { type: 'Local Chrome laboratory; not Lighthouse or real-user percentiles; INP not measured', conditions: '390x844, reduced motion, CPU 4x, 3 Mbps down, 1 Mbps up, 150ms latency, browser cache disabled, 6s observation, 3 samples', samples, medianLcp: median('lcp'), medianCls: median('cls'), medianJavascriptBytes: median('javascriptBytes') };
    if (process.env.SEO_REPORT) fs.writeFileSync(process.env.SEO_REPORT, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
