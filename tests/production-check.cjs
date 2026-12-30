/* eslint-disable @typescript-eslint/no-require-imports -- Standalone Node release check. */
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const port = process.env.AUDIT_PORT || '3107';
const base = process.env.BASE_URL || `http://127.0.0.1:${port}`;

(async () => {
  let server;
  let serverExited = false;
  let output = '';
  try {
    if (!process.env.BASE_URL) {
      server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '--port', port], { stdio: ['ignore', 'pipe', 'pipe'] });
      for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => { output = (output + chunk).slice(-6000); });
      server.on('exit', () => { serverExited = true; });
      let ready = false;
      for (let attempt = 0; attempt < 100; attempt++) {
        if (serverExited) throw Error(`Production server exited: ${output}`);
        try {
          const response = await fetch(base, { signal: AbortSignal.timeout(1000) });
          if (response.ok) { ready = true; break; }
        } catch { /* Server starting. */ }
        await delay(100);
      }
      assert.ok(ready, `Production server did not start: ${output}`);
    }
    const paths = ['/', '/privacy', '/work/portlix', '/work/cashflow', '/work/oracle', '/work/bookforge', '/work/story', '/work/pj-ray', '/work/edmund-katso', '/work', '/start', '/about', '/services/business-websites', '/services/web-applications', '/services/mobile-apps', '/services/ongoing-improvements','/services/ai-automation','/services/saas-products','/services/ugc-video'];
    paths.push('/films/cashflow', '/films/nomi', '/films/vellune');
    paths.push('/solutions/author-websites', '/solutions/publishing-agency-websites',
      '/solutions/bookkeeping-app-development', '/solutions/custom-crm-development');
    const insightsResponse = await fetch(new URL('/insights', base));
    assert.equal(insightsResponse.status, 200);
    const insightsHtml = await insightsResponse.text();
    const publishedArticlePaths = [...new Set([...insightsHtml.matchAll(/href="(\/insights\/[a-z0-9-]+)"/g)].map(match => match[1]))];
    if (publishedArticlePaths.length) paths.push('/insights', ...publishedArticlePaths);
    const titles = new Set();
    const descriptions = new Set();
    let canonicalOrigin;
    let indexable;
    for (const path of paths) {
      const response = await fetch(new URL(path, base));
      assert.equal(response.status, 200, path);
      const html = await response.text();
      const title = html.match(/<title>(.*?)<\/title>/)?.[1];
      const description = html.match(/name="description" content="([^"]+)"/)?.[1];
      assert.ok(title && description, `Missing title/description on ${path}`);
      assert.ok(!titles.has(title), `Duplicate title on ${path}`);
      assert.ok(!descriptions.has(description), `Duplicate description on ${path}`);
      titles.add(title); descriptions.add(description);
      const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert.ok(canonical, `Missing canonical on ${path}`);
      const url = new URL(canonical);
      assert.equal(url.protocol, 'https:');
      canonicalOrigin ||= url.origin;
      assert.equal(url.origin, canonicalOrigin, `Mixed canonical origin on ${path}`);
      if (new URL(base).origin === canonicalOrigin) {
        assert.equal(new URL(response.url).origin, canonicalOrigin, `Hosting redirect disagrees with canonical origin on ${path}`);
      }
      assert.equal(url.pathname, path);
      const robots = html.match(/name="robots" content="([^"]+)"/)?.[1];
      assert.ok(robots, `Missing robots metadata on ${path}`);
      const pageIndexable = !robots.includes('noindex');
      if (indexable === undefined) indexable = pageIndexable;
      assert.equal(pageIndexable, indexable, `Mixed indexing policy on ${path}`);
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(response.headers.get('x-frame-options'), 'DENY');
      assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
      assert.match(response.headers.get('content-security-policy') || '', /frame-ancestors 'none'/);
      assert.equal(response.headers.get('x-powered-by'), null);
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(match => JSON.parse(match[1]));
      const organization = schemas.find(item => item['@type'] === 'Organization');
      assert.equal(organization?.name, 'DelighTech');
      assert.equal(organization?.url, `${canonicalOrigin}/`);
      assert.equal(organization?.email, 'hello@delightech.net');
      assert.equal(organization?.logo, `${canonicalOrigin}/delightech-logo.png`);
      for (const schema of schemas) {
        assert.equal(schema['@context'], 'https://schema.org');
        assert.equal(schema.aggregateRating, undefined);
        assert.equal(schema.address, undefined);
      }
      if (path.startsWith('/services/') || path.startsWith('/work/')) {
        const crumbs = schemas.find(item => item['@type'] === 'BreadcrumbList')?.itemListElement;
        assert.equal(crumbs?.length, 2);
        assert.equal(crumbs[0].position, 1);
        assert.equal(crumbs[0].item, `${canonicalOrigin}/`);
        assert.equal(crumbs[1].position, 2);
        assert.equal(crumbs[1].item, `${canonicalOrigin}${path}`);
      }
      if (path === '/insights/business-growth-checklist') {
        assert.ok(schemas.some(item => item['@type'] === 'WebPage' && item.url === canonical));
        assert.ok(html.includes('href="/resources/business-growth-checklist.pdf"'));
        assert.match(html, /https:\/\/2d939716\.sibforms\.com\/serve\//);
        assert.ok(!html.includes('<form'));
        const resource = await fetch(new URL('/resources/business-growth-checklist.pdf', base));
        assert.equal(resource.status, 200);
        assert.match(resource.headers.get('content-type') || '', /application\/pdf/);
        assert.ok(Buffer.from(await resource.arrayBuffer()).subarray(0, 5).equals(Buffer.from('%PDF-')));
      } else if (path.startsWith('/insights/')) {
        const article = schemas.find(item => item['@type'] === 'Article');
        assert.ok(article?.headline && article.datePublished);
        assert.equal(article.mainEntityOfPage, canonical);
        assert.equal(article.author.name, 'DelighTech');
        assert.equal(article.author.url, `${canonicalOrigin}/`);
        const crumbs = schemas.find(item => item['@type'] === 'BreadcrumbList')?.itemListElement;
        assert.equal(crumbs?.length, 3);
        assert.equal(crumbs[2].item, canonical);
        assert.ok(html.includes('In this article'));
      }
      if (path.startsWith('/services/')) {
        assert.ok(html.includes('Start a project'));
        assert.ok(html.includes('mailto:hello@delightech.net'));
        assert.doesNotMatch(html, /Important boundaries|What we plan together|Explore a sample website|Bay House/i);
        assert.ok(html.includes('Related work'));
        assert.match(html, /href="(?:\/work\/(?:portlix|cashflow|story)|\/)"/);
      }
      if (path === '/') {
        assert.ok(html.includes('Available for new projects'));
        assert.ok(html.includes('/start'));
        assert.ok(html.includes('DelighTech designs and builds websites, web applications, and mobile apps for businesses'));
        assert.ok(html.includes('View work'));
        assert.ok(html.includes('Meet the studio'));
        assert.ok(html.includes('Olaoluwa Moshood'));
      }
      if (path.startsWith('/work/')) {
        assert.ok(html.includes('Why it matters'));
        assert.ok(html.includes('/start'));
        assert.ok(html.includes('mailto:hello@delightech.net'));
        assert.ok(html.includes('href="/#services"'));
        if (path === '/work/portlix') {
          assert.ok(html.includes('Product walkthrough'));
        }
        if (path === '/work/cashflow') {
          assert.ok(html.includes('href="https://www.cashflowapp.biz"'));
          assert.ok(html.includes('Visit Cashflow'));
          assert.ok(html.includes('https://play.google.com/store/apps/details?id=biz.cashflowapp.mobile'));
          assert.ok(!html.includes('cashflow-delight12.vercel.app'));
        }
      }
      if (path === '/start') {
        assert.ok(html.includes('src="https://portlix.site/e/delightech/embed"'));
        assert.ok(!html.includes('Open directly in Portlix'));
      }
      if (path === '/privacy') {
        assert.ok(html.includes('Optional analytics is disabled'));
        assert.ok(html.includes('mailto:hello@delightech.net'));
        assert.ok(html.includes('US hosting region'));
        assert.ok(html.includes('six-month analytics data-retention period'));
        assert.ok(html.includes('Portlix receives'));
        assert.ok(html.includes('your contact details and message'));
        assert.ok(!html.includes('Local preview: privacy contact details are pending'));
        assert.ok(!html.includes('dedicated privacy contact email is being prepared'));
      }
      console.log(`PASS ${path}: status, metadata and response headers`);
    }
    const robotsResponse = await fetch(new URL('/robots.txt', base));
    assert.equal(robotsResponse.status, 200);
    const robots = await robotsResponse.text();
    assert.ok(robots.includes(indexable ? 'Allow: /' : 'Disallow: /'));
    assert.ok(robots.includes(`${canonicalOrigin}/sitemap.xml`));
    const sitemapResponse = await fetch(new URL('/sitemap.xml', base));
    assert.equal(sitemapResponse.status, 200);
    const sitemap = await sitemapResponse.text();
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.deepEqual(locations.sort(), indexable ? paths.map(path => new URL(path, canonicalOrigin).href).sort() : []);
    const missingResponse = await fetch(new URL('/not-a-real-page', base));
    assert.equal(missingResponse.status, 404);
    assert.match(await missingResponse.text(), /name="robots" content="noindex"/);
    assert.ok(insightsHtml.includes(`rel="canonical" href="${canonicalOrigin}/insights"`));
    // The hub deliberately stays out of search while only an editorial brief exists.
    if (!publishedArticlePaths.length) assert.match(insightsHtml, /name="robots" content="noindex/);
    for (const slug of ['how-to-scope-a-web-application', 'not-a-real-article']) {
      if (publishedArticlePaths.includes(`/insights/${slug}`)) continue;
      const draft = await fetch(new URL(`/insights/${slug}`, base));
      assert.equal(draft.status, 404);
    }
    console.log('PASS Insights hub, empty-hub noindex and unpublished/unknown article 404s');
    console.log('PASS robots, sitemap and true 404 handling');
  } finally {
    if (server && !serverExited) {
      server.kill('SIGTERM');
      for (let attempt = 0; attempt < 30 && !serverExited; attempt++) await delay(100);
      if (!serverExited) server.kill('SIGKILL');
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
