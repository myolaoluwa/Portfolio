import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { buildPayload, contentDigest, matchesCanonical } from '../scripts/indexnow.mjs';

test('IndexNow ignores deployment churn and detects meaningful page changes', () => {
  const page = '<title>CRM</title><main class="a"><a href="/start">Start</a></main><script>build1</script>';
  assert.equal(contentDigest(page), contentDigest(page.replace('build1', 'build2').replace('class="a"', 'class="b"')));
  for (const field of ['CRM', '/start', 'Start']) assert.notEqual(contentDigest(page), contentDigest(page.replace(field, 'changed')));
});
import { createHash } from 'node:crypto';
import sharp from 'sharp';

test('Every public route has a lightweight, versioned social card', async () => {
  const env = { NODE_ENV: 'production' };
  const { getPublicSeoPages } = load('src/lib/seo-pages.ts', env);
  const { pageMetadata } = load('src/lib/seo-metadata.ts', env);
  const ids = new Set();
  for (const { path: route } of getPublicSeoPages()) {
    const metadata = pageMetadata({ path: route, title: 'Test', description: 'Test' });
    const image = metadata.openGraph.images[0];
    assert.equal(metadata.twitter.images[0].url, image.url);
    assert.ok(image.alt && !ids.has(image.url), route);
    ids.add(image.url);
    const bytes = fs.readFileSync('public' + new URL(image.url).pathname);
    assert.ok(bytes.length < 120000, route);
    assert.ok(image.url.endsWith(createHash('sha256').update(bytes).digest('hex').slice(0, 10) + '.jpg'));
    const { width, height, format } = await sharp(bytes).metadata();
    assert.deepEqual([width, height, format], [1200, 630, 'jpeg']);
  }
});

function load(file, env = {}, cache = new Map()) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  const context = { exports, process: { env }, URL, Response,
    require: name => load(name.startsWith('@/') ? `src/${name.slice(2)}.ts` : `${path.resolve(path.dirname(file), name)}.ts`, env, cache) };
  cache.set(file, exports);
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
  return exports;
}

test('SEO registry maps unique keyword clusters to actual public pages without invented metrics', () => {
  const registry = JSON.parse(fs.readFileSync('src/lib/seo-keywords.json', 'utf8'));
  const pages = new Set(load('src/lib/seo-pages.ts').getPublicSeoPages().map(p => p.path));
  const terms = new Set(), targets = new Set();
  for (const cluster of registry.clusters) {
    assert.ok(pages.has(cluster.path), cluster.path);
    assert.ok(!targets.has(cluster.path), `Cannibalising primary mapping: ${cluster.path}`); targets.add(cluster.path);
    assert.ok(['informational', 'commercial-investigation', 'transactional', 'navigational'].includes(cluster.intent));
    assert.ok(['observed-serp', 'inferred', 'historical-gsc', 'verified'].includes(cluster.evidence));
    for (const [phrase, intent] of Object.entries(cluster.secondaryIntents || {})) {
      assert.ok(cluster.secondary.includes(phrase));
      assert.ok(['informational', 'commercial-investigation', 'transactional', 'navigational'].includes(intent));
    }
    assert.ok(cluster.sources.length && cluster.sources.every(id => registry.sources[id]));
    assert.ok(cluster.structure.length && cluster.audience && cluster.relevance);
    assert.equal(cluster.metricsVerified, false);
    assert.equal(cluster.competition, null);
    for (const term of [cluster.primary, ...cluster.secondary]) {
      assert.ok(!terms.has(term.toLowerCase()), `Repeated keyword: ${term}`); terms.add(term.toLowerCase());
    }
  }
  for (const query of registry.historicalQueries) {
    assert.ok(terms.has(query.query.toLowerCase()));
    assert.ok(query.source && query.sheet && query.range && query.exportedAt && query.limitation);
    assert.ok(Number.isFinite(query.clicks) && Number.isFinite(query.impressions));
  }
  for (const page of pages) if (!['/privacy', '/insights'].includes(page)) assert.ok(targets.has(page), `Published page needs a keyword/intent map: ${page}`);
});

test('Existing service and project templates retain useful content and complete unique metadata', () => {
  const { serviceOffers, serviceMetadata } = load('src/lib/services.ts');
  const { projects: caseStudies, projectMetadata: caseStudyMetadata } = load('src/lib/projects.ts');
  const titles = new Set(), descriptions = new Set();
  const inspect = (metadata, expectedPath) => {
    assert.ok(metadata.title && metadata.description);
    assert.ok(!titles.has(metadata.title) && !descriptions.has(metadata.description));
    titles.add(metadata.title); descriptions.add(metadata.description);
    assert.equal(metadata.alternates.canonical, `https://delightech.net${expectedPath}`);
    assert.ok(metadata.openGraph.images.length && metadata.twitter.images.length);
  };
  for (const service of serviceOffers) {
    inspect(serviceMetadata(service), `/services/${service.slug}`);
    for (const field of ['title', 'heading', 'description', 'benefit']) assert.ok(service[field].trim(), field);
    for (const field of ['scope', 'proof', 'questions']) assert.ok(service[field].length, field);
  }
  for (const study of Object.values(caseStudies)) {
    inspect(caseStudyMetadata(study), `/work/${study.slug}`);
    for (const field of ['name', 'title', 'category', 'problem', 'decision', 'benefit']) assert.ok(study[field].trim(), field);
    assert.ok(study.steps.length >= 3 && study.steps.every(([title, body]) => title && body));
  }
});

test('Solutions publish only approved, differentiated content with real linked evidence', () => {
  const { solutions, getPublishedSolutions } = load('src/lib/solutions.ts');
  assert.equal(getPublishedSolutions().length, 4);
  for (const page of getPublishedSolutions()) {
    assert.ok(page.related.some(link => link.href.startsWith('/services/')));
    for (const item of page.proof) assert.ok(fs.existsSync('public' + item.image));
  }
  const sample = solutions[0];
  for (const override of [{ publication: 'draft' }, { reviewed: false }, { title: '' }, { slug: '../private' }, { intent: '' }, { sections: [] }, { proof: [] }, { questions: [] }, { related: [] }, { sections: [sample.sections[0], sample.sections[0]] }]) {
    assert.equal(getPublishedSolutions([{ ...sample, ...override }]).length, 0);
  }
  for (const field of ['slug', 'title', 'description', 'heading', 'intent']) {
    const duplicate = { ...sample, slug: 'another-solution', title: 'Another title', description: 'Another description', heading: 'Another heading', intent: 'another-intent', [field]: sample[field] };
    assert.equal(getPublishedSolutions([sample, duplicate]).length, 0, field);
  }
  assert.ok(fs.existsSync(`public${sample.proof[0].image}`));
  assert.ok(fs.existsSync(`public${sample.proof[1].image}`));
});

test('Canonical metadata is complete and cannot accept an external URL or tracking parameters', () => {
  const { pageMetadata } = load('src/lib/seo-metadata.ts');
  const metadata = pageMetadata({ title: 'A title', description: 'A summary', path: '/privacy' });
  assert.equal(metadata.alternates.canonical, 'https://delightech.net/privacy');
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.ok(metadata.openGraph.images[0].url.startsWith('https://delightech.net/'));
  assert.equal(metadata.twitter.description, metadata.description);
  assert.equal(metadata.twitter.card, 'summary_large_image');
  for (const bad of ['https://other.example', '//other.example', '/?query=1', '/#fragment']) assert.throws(() => pageMetadata({ title: 'x', description: 'y', path: bad }));
});

test('Sitemaps exclude nonindexable environments; discovery headers protect previews', async () => {
  assert.equal(load('src/app/sitemap.ts').default().length, load('src/lib/seo-pages.ts').getPublicSeoPages().length);
  for (const env of [{ VERCEL_ENV: 'preview', SITE_INDEXING_ENABLED: 'true' }, { NODE_ENV: 'development' }, { SITE_INDEXING_ENABLED: 'false' }]) {
    assert.equal(load('src/app/sitemap.ts', env).default().length, 0);
    assert.equal(load('src/lib/site-config.ts', env).indexingEnabled, false);
  }
  const config = load('next.config.ts', { VERCEL_ENV: 'preview' }).default;
  assert.ok(config.headers()[0].headers.some(h => h.key === 'X-Robots-Tag' && h.value.includes('noindex')));
});

test('IndexNow is unavailable without a valid public key or on previews', async () => {
  for (const env of [{}, { INDEXNOW_KEY: 'bad' }, { INDEXNOW_KEY: 'abcdefgh1234', VERCEL_ENV: 'preview' }]) {
    assert.equal(load('src/app/indexnow-key.txt/route.ts', env).GET().status, 404);
  }
  const result = load('src/app/indexnow-key.txt/route.ts', { INDEXNOW_KEY: 'abcdefgh1234' }).GET();
  assert.equal(result.status, 200);
  assert.equal(await result.text(), 'abcdefgh1234');
  assert.equal(result.headers.get('x-robots-tag'), 'noindex');
});

test('IndexNow payload rejects foreign hosts, query variants and missing credentials', () => {
  const sample = { origin: 'https://delightech.net', key: 'abcdefgh1234', urls: ['https://delightech.net/solutions/author-websites'] };
  assert.equal(buildPayload(sample).keyLocation, 'https://delightech.net/indexnow-key.txt');
  assert.equal(buildPayload({ ...sample, urls: [...sample.urls, ...sample.urls] }).urlList.length, 1);
  for (const override of [{ origin: 'https://staging.example' }, { key: '' }, { urls: [] }, { urls: ['https://foreign.example/'] }, { urls: ['https://delightech.net/?utm_source=test'] }]) assert.throws(() => buildPayload({ ...sample, ...override }));
});

test('IndexNow accepts the production root canonical with or without a trailing slash', () => {
  const home = 'https://delightech.net/';
  assert.ok(matchesCanonical('<link rel="canonical" href="https://delightech.net"/>', home));
  assert.ok(matchesCanonical('<link href="https://delightech.net/" rel="canonical">', home));
  assert.equal(matchesCanonical('<link rel="canonical" href="https://delightech.net/work">', home), false);
});
