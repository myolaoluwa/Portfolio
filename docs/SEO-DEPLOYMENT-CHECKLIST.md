# SEO release checklist — review before production

Branch: `seo/comprehensive-readiness`. Nothing in this implementation authorizes
a push, deployment, external account creation, sitemap submission or outreach.
The existing worktree's analytics-removal edits and untracked banner drafts were
preserved. Review those pending edits alongside this release; do not stage drafts
or `.env.local` indiscriminately.

## Pre-release

- Review the new author solution's wording and screenshots. Check actual claims,
  book edition links and permission for any new credits. No outcomes were invented.
- Run `npm ci`, `npm run lint`, `npm run test:unit`, `npm run build`,
  `npm run test:production`, `npm audit`, and `npm run test:browser`.
- For installed macOS Chrome set `CHROME_PATH=/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
  CI installs Chromium, Firefox and WebKit; do not claim those engines passed
  from a Chrome-only local run. `BASE_URL` targets an already-running build.
- Run `BASE_URL=http://localhost:3123 npm run test:seo` against a production build.
  It checks actual server HTML without JavaScript, metadata uniqueness, schemas,
  crawlable links/fragments, orphans, tracking canonicals and true noindex 404s.
- Run `test:seo-lab` separately from other CPU-intensive work. Save real results;
  it is a comparable diagnostic, not a guarantee of field Web Vitals.
- Confirm the optional analytics removal remains active: no remote collector,
  consent dialog, floating preference control or automatic event collection.
- Review `git diff`, preserve unrelated files and obtain explicit deployment
  approval. No migrations or URL renaming are required.
- Confirm the hosting plan permits the intended commercial use before campaigns;
  account billing/plan suitability has not been verified or changed in this release.

## Configuration

| Variable | Requirement |
| --- | --- |
| `SITE_URL` | Approved production HTTPS origin `https://delightech.net` |
| `SITE_INDEXING_ENABLED` | Production true; hosted previews/staging false |
| `VERCEL_ENV` | Vercel preview/development always force noindex; preview header also protects non-HTML resources |
| `GOOGLE_SITE_VERIFICATION` | Optional actual HTML verification token; existing DNS verification can remain without it |
| `BING_SITE_VERIFICATION` | Optional actual Bing `msvalidate.01` token; no token invented |
| `INDEXNOW_KEY` | Optional public ownership key, 8–128 letters/digits/hyphens; rebuild after setting |
| Legacy analytics variables | Do not reactivate collection; layout deliberately does not mount analytics components |

Vercel production installs/builds from the lockfile. Next.js is patched from
16.4.4 to 16.4.6; compatible transitive tooling security updates are also locked.
This is not a framework migration. Review the lockfile with the source changes.
Self-hosted staging must explicitly disable indexing (or use access protection).
`next dev` is noindex. A production-mode local audit intentionally tests the
production policy; never publish that build as an unprotected staging site.

## After owner-approved deployment

1. Confirm the deployment itself succeeded and points to this reviewed revision.
2. Run `BASE_URL=https://delightech.net npm run test:production` and `test:seo`.
   Recheck `https://www.delightech.net/services/web-applications` redirects once
   to the apex with path/query preserved; HTTP should upgrade to HTTPS. Inspect
   a deliberately nonexistent route for 404, not a homepage redirect.
3. Check `https://delightech.net/sitemap.xml` includes 15 current canonical pages,
   including `/solutions/author-websites`, and production robots allows crawling.
   Future reviewed pages change that count; update count assertions deliberately.
4. In the existing verified Search Console property, confirm the sitemap remains
   successful and inspect the new canonical URL. Existing successful sitemap
   submission usually needs no replacement. Request recrawl only when useful.
5. In the owner's Bing Webmaster account, verify/import the property and submit
   `https://delightech.net/sitemap.xml`. Provide real account tokens if HTML
   verification is selected. No account or submission has been done by this code.
6. Check applicable schemas with Google's Rich Results Test and/or Schema.org
   validator. Local parsing checks structure/consistency, not search-engine
   approval. `Service` and `WebSite` do not promise special rich results.
7. Inspect real mobile/desktop rendering and enquiry/booking destinations without
   submitting test enquiries. Confirm live privacy wording matches collection.

## Optional IndexNow — no Google Indexing API

1. Generate an ownership key locally, for example `openssl rand -hex 16`. This is
   public proof, not a private API credential. Put it in `INDEXNOW_KEY` on the
   approved production environment, never in `NEXT_PUBLIC_*` credentials.
2. Rebuild/deploy only with approval. Confirm `/indexnow-key.txt` returns exactly
   the key as plain text. It is 404 while unconfigured or on a preview build.
3. Dry run: `npm run seo:indexnow -- /solutions/author-websites`.
4. Only after explicit submission approval, run:
   `npm run seo:indexnow -- --submit /solutions/author-websites`.
5. The script verifies the deployed public key, sitemap membership, 200 response,
   canonical and indexing policy before POSTing to `api.indexnow.org`. For a real
   removal use `--deleted` only after the URL returns 404/410 and leaves sitemap.
6. A local ignored ledger suppresses unchanged and repeated-within-24h submissions.
   Keep that ledger if repeating work from the same machine. Do not run per request
   or automatically submit the whole site on a timer. Across machines there is no
   shared deduplication; coordinate the release operator.
7. HTTP 200/202 acknowledges a notification; it does not prove crawling or indexing.
   See the [official protocol](https://www.indexnow.org/documentation).

No Google Indexing API is added: ordinary service/portfolio pages are not an
eligible reason to use it. Search Console manual inspection remains available.

## Rollback and owner actions

If a regression appears, use the hosting provider's previous known-good deployment
after approval; do not reset the user's worktree. Restore matching code and lockfile
together. Keep the established apex and existing URLs. A rollback removing the
new solution should also remove its links/sitemap entry; it should return 404,
not a misleading homepage 200. Prefer fixing forward if reverting would restore
a known vulnerable dependency.

Still owner-controlled: preview/content approval, production deployment, current
Search Console/Bing evidence, actual verification tokens if needed, IndexNow
activation/submission, qualified enquiry reporting and approved real testimonials.
No rankings, indexing, lead volume, account verification or field CWV pass is
guaranteed by this checklist.
