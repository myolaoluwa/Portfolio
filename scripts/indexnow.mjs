import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function buildPayload({ origin, key, urls }) {
  if (origin !== 'https://delightech.net') throw Error('Only the approved production origin can be submitted.');
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw Error('Set INDEXNOW_KEY (8–128 letters, digits or hyphens).');
  if (!urls.length || urls.length > 10000) throw Error('Submit 1–10,000 changed URLs.');
  for (const value of urls) {
    const url = new URL(value);
    if (url.origin !== origin || url.search || url.hash || url.username || url.password) throw Error(`Not a canonical production URL: ${value}`);
  }
  return { host: new URL(origin).host, key, keyLocation: `${origin}/indexnow-key.txt`, urlList: [...new Set(urls)] };
}

export function matchesCanonical(html, url) {
  const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*>/i)?.[0]
    ?.match(/\bhref="([^"]+)"/i)?.[1];
  if (!canonical) return false;
  try { return new URL(canonical).href === url; } catch { return false; }
}

// Ignore build-specific script URLs, CSS class names and hydration data.
export function contentDigest(html) {
  const visible = html.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  const fields = visible.match(/<meta\b[^>]*(?:description|og:image)[^>]*>|(?:href|src|alt)="[^"]*"/gi) || [];
  const text = visible.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(JSON.stringify([text, fields.filter(f => !f.includes('/_next/static/'))])).digest('hex');
}

async function main() {
  try { process.loadEnvFile('.env.local'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const args = process.argv.slice(2);
  const submit = args.includes('--submit'), deleted = args.includes('--deleted');
  const sync = args.includes('--sitemap');
  const unknown = args.filter(arg => arg.startsWith('--') && !['--submit', '--deleted', '--sitemap'].includes(arg));
  if (unknown.length) throw Error(`Unknown option: ${unknown.join(', ')}`);
  const paths = args.filter(arg => !arg.startsWith('--'));
  if (sync && (deleted || paths.length)) throw Error('Sitemap sync cannot be mixed with explicit paths or deletions.');
  if (!paths.length && !sync) throw Error('Provide changed canonical paths, e.g. npm run seo:indexnow -- /solutions/author-websites. Dry-run is the default.');
  const origin = 'https://delightech.net';
  for (const value of paths) if (!/^\/(?!\/)/.test(value) || /[?#]/.test(value)) throw Error('Use internal paths without query or fragment.');
  const urls = [...new Set(paths.map(value => new URL(value, origin).href))];
  if (!submit && !sync) {
    console.log(JSON.stringify({ mode: 'dry-run; nothing submitted', origin, urls, deleted, keyConfigured: !!process.env.INDEXNOW_KEY }, null, 2));
    return;
  }
  const request = url => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  const sitemapResponse = await request(`${origin}/sitemap.xml`);
  if (!sitemapResponse.ok) throw Error('Production sitemap unavailable.');
  const sitemap = await sitemapResponse.text();
  const eligible = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
  if (sync && !submit) return console.log('Dry run', [...eligible]);
  const payload = buildPayload({ origin, key: process.env.INDEXNOW_KEY || '', urls: sync ? [...eligible] : urls });
  const proof = await request(payload.keyLocation);
  if (proof.status !== 200 || (await proof.text()).trim() !== payload.key) throw Error('Deploy the matching public key before submitting.');
  const ledgerPath = path.resolve('.cache/seo-indexnow.json');
  const ledger = fs.existsSync(ledgerPath) ? JSON.parse(fs.readFileSync(ledgerPath, 'utf8')) : {};
  const pending = [];
  for (const url of payload.urlList) {
    const response = await request(url);
    const html = await response.text();
    if (deleted) {
      if (![404, 410].includes(response.status) || eligible.has(url)) throw Error(`Deleted URL must be 404/410 and absent from sitemap: ${url}`);
    } else if (response.status !== 200 || !eligible.has(url) || !matchesCanonical(html, url) || /name="robots" content="[^"]*noindex/.test(html) || response.headers.get('x-robots-tag')?.includes('noindex')) {
      throw Error(`Not an eligible deployed canonical page (HTTP ${response.status}): ${url}`);
    }
    const hash = contentDigest(deleted ? `deleted:${response.status}` : html);
    const previous = ledger[url];
    if (previous?.hash === hash || (previous && Date.now() - previous.at < 86400000)) continue;
    pending.push({ url, hash });
  }
  if (!pending.length) { console.log('No new eligible changes; duplicate submissions skipped.'); return; }
  payload.urlList = pending.map(entry => entry.url);
  const response = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
  if (![200, 202].includes(response.status)) throw Error(`IndexNow returned ${response.status}; no success recorded.`);
  fs.mkdirSync(path.dirname(ledgerPath), { recursive: true });
  for (const entry of pending) ledger[entry.url] = { hash: entry.hash, at: Date.now() };
  fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
  console.log(`IndexNow accepted ${pending.length} URL notification(s), HTTP ${response.status}. This is not confirmation of indexing.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(error => { console.error(error.message); process.exitCode = 1; });
