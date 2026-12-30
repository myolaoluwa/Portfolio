/* eslint-disable @typescript-eslint/no-require-imports -- Standalone HTTP/browser SEO audit. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:3122';
const errors = [], warnings = [], pages = [];
const check = (condition, message) => { if (!condition) errors.push(message); };

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const sitemapResponse = await fetch(new URL('/sitemap.xml', base));
    check(sitemapResponse.status === 200, 'Sitemap must return 200');
    const xml = await sitemapResponse.text();
    check(xml.includes('http://www.sitemaps.org/schemas/sitemap/0.9'), 'Sitemap XML namespace');
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    check(urls.length > 0 && new Set(urls).size === urls.length, 'Nonempty unique sitemap');
    const origin = new URL(urls[0]).origin;
    const paths = urls.map(url => new URL(url).pathname);
    const documents = new Map();
    for (const url of urls) {
      check(new URL(url).origin === origin && new URL(url).protocol === 'https:' && !new URL(url).search, `Canonical sitemap URL: ${url}`);
      const path = new URL(url).pathname;
      const response = await fetch(new URL(path, base), { redirect: 'manual' });
      check(response.status === 200, `Sitemap destination status ${response.status}: ${path}`);
      const html = await response.text();
      const page = await context.newPage();
      // Inspect the actual server response without hydration or third-party execution.
      await page.goto(new URL(path, base).href);
      const data = await page.evaluate(() => ({
        title: document.title,
        player: document.querySelector('main video')?.getAttribute('src'),
        description: document.querySelector('meta[name="description"]')?.content,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        robots: document.querySelector('meta[name="robots"]')?.content,
        ogTitle: document.querySelector('meta[property="og:title"]')?.content,
        ogDescription: document.querySelector('meta[property="og:description"]')?.content,
        ogUrl: document.querySelector('meta[property="og:url"]')?.content,
        ogImage: document.querySelector('meta[property="og:image"]')?.content,
        twitter: document.querySelector('meta[name="twitter:card"]')?.content,
        metaKeywords: !!document.querySelector('meta[name="keywords"]'),
        h1: [...document.querySelectorAll('h1')].map(e => e.textContent.trim()),
        ids: [...document.querySelectorAll('[id]')].map(e => e.id),
        links: [...document.querySelectorAll('a[href]')].map(e => e.getAttribute('href')),
        missingAlt: [...document.images].filter(e => !e.hasAttribute('alt')).length,
        schemas: [...document.querySelectorAll('script[type="application/ld+json"]')].map(e => JSON.parse(e.textContent)),
      }));
      documents.set(path, data);
      for (const key of ['title', 'description', 'robots', 'ogTitle', 'ogDescription', 'ogUrl', 'ogImage', 'twitter']) check(!!data[key], `${path}: missing ${key}`);
      check(data.canonical === url, `${path}: canonical does not match sitemap`);
      check(data.ogUrl && new URL(data.ogUrl).href === new URL(url).href, `${path}: OG URL does not match canonical`);
      check(data.h1.length === 1 && !!data.h1[0], `${path}: expected one descriptive H1`);
      check(!data.missingAlt, `${path}: image missing alt attribute`);
      check(!data.robots?.includes('noindex'), `${path}: sitemap includes noindex page`);
      check(html.includes('<h1'), `${path}: H1 absent from server HTML`);
      if (path.startsWith('/films/')) {
        const video = data.schemas.find(s => s['@type'] === 'VideoObject');
        check(video && video.name === data.h1[0] && video.mainEntityOfPage === url
          && Number.isFinite(Date.parse(video.uploadDate)) && data.player
          && video.contentUrl === new URL(data.player, origin).href
          && xml.includes(video.contentUrl) && xml.includes(video.thumbnailUrl),
        `${path}: watch page, player and video sitemap must agree`);
      }
      check(data.schemas.length > 0 && data.schemas.every(s => s['@context'] === 'https://schema.org'), `${path}: JSON-LD structure`);
      for (const schema of data.schemas) {
        check(!schema.aggregateRating && !schema.review, `${path}: unapproved ratings/reviews in schema`);
        if (schema['@type'] === 'Organization') check(schema.name === 'DelighTech' && schema.url === `${origin}/` && schema.logo === `${origin}/delightech-logo.png`, `${path}: organization identity`);
        if (schema['@type'] === 'WebSite') check(schema.url === `${origin}/` && schema.publisher?.['@id'] === `${origin}/#organization`, `${path}: website identity`);
        if (schema['@type'] === 'Service') check(schema.name && schema.description === data.description && schema.url === url && schema.provider?.['@id'] === `${origin}/#organization`, `${path}: service schema must describe visible offer`);
        if (schema['@type'] === 'Article') check(schema.headline === data.h1[0] && schema.mainEntityOfPage === url && Number.isFinite(Date.parse(schema.datePublished)) && schema.publisher?.['@id'] === `${origin}/#organization`, `${path}: article identity and dates`);
        if (schema['@type'] === 'BreadcrumbList') check(schema.itemListElement?.at(-1)?.item === url && schema.itemListElement.every((item, index) => item.position === index + 1 && item.name && item.item), `${path}: canonical breadcrumb sequence`);
      }
      if (data.metaKeywords) warnings.push(`${path}: obsolete meta keywords`);
      pages.push({ path, title: data.title, description: data.description, h1: data.h1[0], htmlBytes: Buffer.byteLength(html), schemaTypes: data.schemas.map(s => s['@type']) });
      await page.close();
    }
    for (const field of ['title', 'description']) check(new Set(pages.map(p => p[field])).size === pages.length, `Duplicate ${field}`);
    const graph = new Map(paths.map(path => [path, new Set()]));
    const externals = new Set();
    for (const [path, doc] of documents) for (const href of doc.links) {
      if (!href || /^(mailto:|tel:|javascript:)/.test(href)) continue;
      const target = new URL(href, new URL(path, origin));
      if (target.origin !== origin) { if (target.protocol === 'https:') externals.add(target.href); continue; }
      // Check downloadable assets independently of the HTML page graph.
      const mime = ['/DelighTech.pdf','/resources/business-growth-checklist.pdf'].includes(target.pathname) ? 'application/pdf'
        : /^\/media\/[\w/-]+\.webp$/.test(target.pathname) ? 'image/webp' : null;
      if (mime) {
        const asset = await fetch(new URL(target.pathname, base), { method: 'HEAD', redirect: 'manual' });
        check(asset.status === 200 && asset.headers.get('content-type')?.startsWith(mime)
          && Number(asset.headers.get('content-length')) > 0, `${path}: unavailable asset ${href}`);
        continue;
      }
      const targetDoc = documents.get(target.pathname);
      if (!targetDoc) {
        check(false, `${path}: internal page absent from sitemap or broken: ${target.pathname}`);
        continue;
      }
      graph.get(path).add(target.pathname);
      if (target.hash) check(targetDoc.ids.includes(decodeURIComponent(target.hash.slice(1))), `${path}: broken fragment ${href}`);
    }
    const reachable = new Set(['/']), queue = ['/'];
    while (queue.length) for (const target of graph.get(queue.shift()) || []) if (!reachable.has(target)) { reachable.add(target); queue.push(target); }
    for (const path of paths) check(reachable.has(path), `Orphan page: ${path}`);
    const robotsResponse = await fetch(new URL('/robots.txt', base));
    const robots = await robotsResponse.text();
    check(robotsResponse.status === 200 && robots.includes(`Sitemap: ${origin}/sitemap.xml`) && robots.includes('Allow: /'), 'Production robots discovery policy');
    for (const path of ['/not-a-real-page', '/insights/not-a-real-article', '/solutions/not-a-real-solution']) {
      const response = await fetch(new URL(path, base), { redirect: 'manual' });
      check(response.status === 404 && (await response.text()).includes('noindex'), `Real noindex 404: ${path}`);
    }
    const parameter = await fetch(new URL('/services/web-applications?utm_source=seo-audit', base));
    check((await parameter.text()).includes(`rel="canonical" href="${origin}/services/web-applications"`), 'Tracking parameter canonical');
    for (const agent of ['Googlebot', 'bingbot']) {
      const response = await fetch(new URL('/services/web-applications', base), { headers: { 'User-Agent': agent }, redirect: 'manual' });
      check(response.status === 200 && (await response.text()).includes(documents.get('/services/web-applications').h1[0]), `${agent}: important content available in server HTML`);
    }
    if (process.env.SEO_EXTERNAL_LINKS === 'true') for (const url of externals) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (!response.ok) warnings.push(`External link ${response.status} (manual review; may block automation): ${url}`);
      } catch { warnings.push(`External link unavailable from audit network: ${url}`); }
    }
    const report = { date: new Date().toISOString(), base, pages, pageCount: pages.length, reachablePages: reachable.size, externalLinks: externals.size, errors, warnings };
    if (process.env.SEO_REPORT) fs.writeFileSync(process.env.SEO_REPORT, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    assert.deepEqual(errors, [], 'SEO audit errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
