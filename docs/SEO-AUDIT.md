# Comprehensive SEO engineering audit

Audit date: December 3, 2026. Branch: `seo/comprehensive-readiness`.
Scope: repository, public production HTTP/browser baseline, actual local production
builds, a separately built preview configuration and current public research.
This release has **not been committed, pushed or deployed**.

## Executive assessment

The original site already had a sound static-rendering and content foundation:
14 public pages, unique titles/descriptions, an apex canonical, crawlable service
and project links, three reviewed articles, a generated sitemap, real 404s,
responsive media, reduced motion and functional enquiry/booking links. A rebuild
or bulk SEO-page rollout was not justified.

The implementation improves shared metadata, entity markup, publishing safeguards,
preview protection and automated QA, and adds one substantiated commercial page
for author website design. It preserves the cinematic experience and branding.
Optional analytics remains disabled, as explicitly requested by the owner.

## Baseline findings and disposition

| Severity / priority | Evidence before implementation | Action |
| --- | --- | --- |
| High release priority | Next.js 16.4.4 runtime audit flagged one affected package with seven moderate advisory entries; build raised a security recommendation | Patched Next/eslint-config-next to 16.4.6, refreshed compatible transitive tooling; final dependency audit required |
| Medium | Privacy route's shallow Open Graph override omitted its sharing image; Twitter content inherited homepage wording | Shared complete metadata builder fixes privacy and reusable page families |
| Medium | No structured keyword provenance/intent/status registry, only historical Markdown research | 66 phrases / 13 clusters / 13 targets; one historical brand query and 65 provisional phrases, with explicit data limits |
| Medium | Author website proof existed only within the homepage/general website service | One original solution page with two real examples, scope decisions, buyer questions and conversion links |
| Medium | No solution publishing gate; article duplicate metadata/slug conflicts were not excluded at the record layer | New solution approval/differentiation/evidence gates; stronger article duplicate protection |
| Medium | Preview pages had HTML noindex but still emitted a sitemap containing public URLs; no explicit noindex response header | Empty preview sitemap, noindex headers, noindex in local development; production crawler policy unchanged |
| Medium | Existing tests covered known routes but not the complete anchor/reachability graph or new solution family | New no-JavaScript SEO crawl verifies sitemap destinations, internal links/fragments, orphan pages, schema identity and bot-style HTTP retrieval; integrated into browser CI suite |
| Low | Obsolete meta-keywords inherited across all 14 pages | Removed; keyword registry is not rendered as a meta tag |
| Low | Case-study names and block headings concatenated in text extraction, e.g. `CashflowBusiness…` | Explicit separating space; visual layout preserved |
| Low | Search integration setup required ad hoc manual handling | Optional real verification tokens and guarded, dry-run-first IndexNow tooling; no submissions made |
| External evidence limit | October owner exports are available, but no current GSC/Bing account/index report, field CWV dataset, verified enquiry attribution or approved quantitative project results | Historical data documented separately; current account/manual follow-up still needed without reactivating analytics |

No critical crawl-blocking SEO defect was confirmed in the production baseline.
The first crawler version falsely treated root OG URL spellings with/without the
trailing slash as different. The test was corrected to compare parsed URLs; that
normalization is **not** counted as a website defect fixed by this release.

## What was implemented

- `src/lib/seo-metadata.ts`: shared canonical, title, description, OG and Twitter
  defaults for four services, four project pages, three articles, privacy and the
  new solution. Existing bespoke homepage/Insights-hub metadata remains valid.
- `src/lib/seo-pages.ts` and sitemap: centralized eligible public destinations;
  real article dates only, no fake build-time freshness, no preview sitemap URLs.
- `src/lib/solutions.ts` and `/solutions/[slug]`: statically generated, approved
  data-driven content, complete metadata and Service/Breadcrumb schema. One new
  eligible page; zero actual records excluded by the gate. Invalid fixtures are
  tested but not published as fictional future offerings.
- Homepage website showcase and business website service link to the new offer.
  It links back to actual work and relevant services/reading; no orphan page.
- Four service pages now have factual Service markup; all pages inherit WebSite
  linked to the existing Organization identity. No fake addresses, ratings,
  testimonials, awards, prices or foreign offices were added.
- Optional Google/Bing HTML verification variables accept real owner-provided
  tokens only. Existing DNS verification is not replaced or altered.
- `/indexnow-key.txt` and `scripts/indexnow.mjs`: disabled until a real public key
  is configured; dry-run default, explicit changed paths, deployed eligibility
  checks, duplicate suppression and guarded deletion notifications. No remote
  notification, sitemap submission or Google Indexing API use occurred.
- Runtime and compatible development dependency security fixes; no new direct dependency,
  analytics SDK, CMS or database. Existing `.env.local` was not edited.

## Audit coverage and intentional exclusions

**Crawl/rendering:** normal server HTML and no-JavaScript browser inspection;
titles, descriptions, H1, canonicals, OG/Twitter, image alt attributes, JSON-LD,
internal destinations/fragments, homepage reachability, parameter canonicals and
true unknown-route 404s. Googlebot/Bingbot-style requests test availability, not
proof of actual crawler visits or access from every crawler IP. Production apex
returned 200 and www service path returned a direct 308 to the apex during baseline.

**Content:** preserve studio-owned versus collaboration labels, account-free
walkthroughs, actual Play Store/official product URLs, honest platform/scope
boundaries and real author-site captures. No measured outcomes were invented.
The additional author page addresses a distinct buying task, not a country or
keyword-variation doorway. No unrelated old URL was removed or renamed.

**Media/performance:** retain preloaded optimized opening image, deferred portrait,
responsive WebP screenshots, deferred video and below-fold optimized posters,
font-loading strategy and reduced motion. The initial lab result did not justify
replacing the cinematic design. Captions/transcripts already available remain;
no speech or video upload date was fabricated. No VideoObject/FAQ rich-result
promise: these are commercial pages with incidental films, not a verified video
watch-page programme or a government/health FAQ publisher.

**International/AI:** English `lang` remains; no translations, hreflang, local
offices, geographic redirects or regional duplicates were invented. Production
wildcard crawler permissions, including AI training permissions, are unchanged.
Useful HTML/entity clarity matters; no “AI ranking” plugin or mandatory `llms.txt`.
Official Google/Bing/IndexNow/AI-crawler sources are recorded in the linked docs.

**Private/staging:** no authenticated/admin route family exists in this portfolio.
Noindex/robots is not security; private future features require authentication.
Preview build tested independently, then production configuration restored.

**External authority/accounts:** qualitative competitor and legitimate distribution
research only. No complete backlink index, authenticated SEO account, current
search ranking/traffic baseline or external Rich Results approval was available.
Provider errors/automation blocks must be reviewed, not called broken links
without confirmation. No outreach, accounts, listings, purchases or DNS changes.

## Validation and before/after measurements

The final local browser suite passed against the production artifact. Lab figures
must not be presented as production field percentiles or ranking gains.

### Technical comparison

| Check | Initial baseline | Reviewed implementation |
| --- | --- | --- |
| Eligible public pages | 14 | 15, with one differentiated author solution |
| Unique title/description pairs | 14 | 15 |
| Sharing image coverage | 13/14 | 15/15 |
| Pages emitting obsolete meta keywords | 14 | 0 |
| Sitemap-page reachability from homepage | 14/14 | 15/15 |
| Broken internal destinations/fragments found | 0 | 0 |
| Service schema coverage | 0 | Five actual offers: four services and the author solution |
| WebSite identity schema | Absent | Linked to Organization on every page |
| Preview sitemap behavior | Source emitted public URLs regardless of indexing state | Empty sitemap verified in a separately built preview |
| Vulnerable runtime packages in initial audit | One Next package, seven moderate advisories | Zero reported in final runtime/full dependency audits |

### Successful checks

- ESLint; explicit `tsc --noEmit`; **32 unit tests**.
- Normal production build with **11 prebuild content/SEO checks** and TypeScript.
- Production HTTP/header/metadata/sitemap/404 checks across **15 routes**.
- Separate preview build with a preview origin and an intentionally true indexing
  variable: all pages still noindex, empty sitemap, noindex headers on HTML,
  sitemap and an image. Normal production artifact restored afterward.
- Full `test:browser` using installed Chrome: 13 opening/chapter viewport layouts
  including portrait/landscape; deferred portrait/media and fallback fonts;
  services plus new solution at 320/390/768/1440; Insights/articles; Cashflow at
  seven widths; source/evidence labels; actual website previews and native FAQ.
- Axe automated A/AA rules, keyboard focus/skip/video behavior and overflow across
  all **15 routes at 393 and 1440 pixels**. Enlarged-content and no-JavaScript
  regressions passed. This is not full accessibility compliance certification.
- Disabled analytics across navigation/reload, including absent, denied and old
  granted saved preferences: no unsolicited collector traffic or preference UI.
- Complete SEO crawl without hydration: metadata, schema identity/sequence,
  canonical destinations, normal links, fragments, orphans, parameter URL and
  Googlebot/Bingbot-style retrieval. Ordinary public external links were checked
  separately; provider blocking is a warning, not an automatic broken-link claim.
- IndexNow payload validation, key unavailable/configured/preview cases and dry
  run. **Nothing was submitted.**
- Existing read-only production operations smoke check passed for the **14 live
  URLs**, www redirect with preserved path/query and essential media headers.
  This is the old deployment, not evidence the new solution is already live.

### Failures encountered and corrected

The initial Next build raised a known-vulnerability stop/recommendation; patching
and retesting resolved it. Central metadata imports exposed two older VM test
loaders that could not resolve local module dependencies; those harnesses now
load the real local data modules. A services browser test expected exactly three
related links; it now verifies the correct destinations, including the author
solution where appropriate. An intermittent Cashflow test waited for a deferred
preview after scrolling only the enclosing card; it now scrolls the real preview
frame. The corrected full Chrome suite passed. No failing rule was disabled.

Fresh Firefox/WebKit runs, physical-device testing, remote CI execution, provider
Rich Results validation, live account data and post-deployment tests remain
unverified. The browsers are not installed locally; existing CI is configured to
install/run them after an approved push. Do not report that future CI result as
already passing.

### Comparable laboratory sampling

Same installed Chrome, local production-mode builds, 390×844 viewport, reduced
motion, 4× CPU slowdown, 3 Mbps download/1 Mbps upload, 150 ms simulated latency,
browser cache disabled, three samples with six-second observation. This is a
custom Chrome diagnostic, **not Lighthouse and not real-user percentiles**.

| Diagnostic | Initial | Final, sampled without concurrent browser/build jobs |
| --- | --- | --- |
| LCP samples (ms) | 1,344 / 1,260 / 1,276 | 1,472 / 1,288 / 1,288 |
| Median LCP | 1,276 ms | 1,288 ms |
| Median CLS | 0 | 0 |
| Initial resource JavaScript transfer | 156,715 bytes | 156,715 bytes |
| Horizontal overflow in samples | None | None |
| INP / field 75th percentile | Not measured | Not measured |

The 12 ms median difference is not a meaningful demonstrated improvement or
regression. No page-speed gain is claimed. Existing hero/font/media optimizations
were preserved; the new content/schema did not increase measured opening JS.
An intermediate run made while other browser work was active returned median
LCP 2,944 ms. It is recorded here rather than hidden, but is not used as a
comparable before/after result because machine load differed. The stable final
sample does **not** establish that production mobile LCP/INP/CLS meets Google's
field thresholds. Production hosting, connections and devices still matter.

Final artifacts: [`seo-evidence/audit-final.json`](seo-evidence/audit-final.json)
and [`seo-evidence/lab-final.json`](seo-evidence/lab-final.json). The final SEO
crawl reports **15 reachable pages, zero errors and zero warnings**, including
the optional public external-link check. Raw original workbooks were not copied
into the repository.

### Final readiness

**Ready for review with documented limitations.** No unresolved critical local
SEO/build failure remains in the tested scope. This is not a declaration that
every production, account, commercial-hosting or field-performance prerequisite
has been independently verified. Deployment approval, post-deployment checks,
fresh Search Console/Bing reports, optional IndexNow activation, remote
cross-browser CI and real qualified-enquiry evidence remain owner-controlled or
pending. Off-page outreach and ongoing SEO are continuing work, not a release
that can be marked permanently finished.

Local review: `http://localhost:3123/solutions/author-websites` and homepage
`http://localhost:3123/`. Nothing has been committed, pushed or deployed.

### Execution checklist

| Phase | Status | Evidence / boundary |
| --- | --- | --- |
| 1. Understand site | Completed | Next.js App Router, React/TypeScript, static routes, Vercel configuration files, service/product evidence and actual production/local HTML inspected |
| 2. Initial audit | Completed | 14-page baseline; findings/severity above; historical GSC exports separately inspected, not treated as current |
| 3. Keyword research | Completed with evidence limits | 66 phrases, 13 clusters/targets; one historical branded query, 65 provisional terms; no current volumes/difficulty invented |
| 4. Competitors | Completed with evidence limits | Primary author/application/maintenance pages inspected; no full backlink database or localized ranking report available |
| 5. Technical implementation | Completed locally | Metadata, eligible-page registry/sitemap, preview headers, schema relationships, parameter canonicals and real 404 validation |
| 6. On-page | Completed locally | Complete metadata across existing families, clearer linked author offer, meaningful semantic text and preserved enquiry paths |
| 7. Programmatic SEO | Completed locally | One new static solution template/page; editorial gates, duplicate prevention, keyword mapping and automatic eligible sitemap coverage |
| 8. Performance | Completed diagnostic work; field validation pending | Comparable local lab sampling, resource/JS checks and preserved existing loading optimizations; no live 75th-percentile INP/CrUX claim |
| 9. Images/video | Completed scoped review | Responsive optimized screenshots, prioritized hero, deferred video/posters and existing actual captions retained; no invented transcript/upload dates |
| 10. Mobile/accessibility | Completed local Chrome scope | Responsive, keyboard, zoom, video and automated A/AA checks; physical devices and fresh Firefox/WebKit execution remain unverified |
| 11. AI discovery | Completed scoped implementation/research | Crawlable HTML/entity clarity; official crawler docs reviewed; no training-permission changes or speculative mandatory files |
| 12. Search integrations | Prepared; external activation blocked | Existing GSC domain preserved, optional real verification variables and IndexNow key/submission tooling prepared; owner account/configuration/deployment approval needed |
| 13. Conversion | Completed scoped implementation | Author intent→real examples→scope→booking/email; existing product/service paths preserved; no invented conversion gains |
| 14. Measurement | Completed preparation; ongoing reporting pending | Respect owner-disabled analytics; documented GSC/Bing and manual qualified-enquiry framework, no duplicate/new tracker |
| 15. Off-page | Completed research; execution pending approval | Legitimate author credits, owned product links, listings and content distribution documented; no outreach, purchases or submissions |
| 16. QA | Completed local scope | Prebuild content checks and CI browser-suite integration; final commands recorded below; remote CI/other-engine results not assumed |
| 17. Final audit | Completed local scope | Final server/browser SEO crawl and production checks; actual post-deployment validation remains pending |
| 18. Documentation | Completed | All five requested documents, registry, maintenance instructions, deployment/rollback guidance |
| 19. Production safety | Completed preparation; deployment pending approval | Separate branch, unrelated changes preserved, no push/deployment/DNS/account mutations |
| 20. Delivery | Completed with documented limitations | Reviewable local implementation and evidence; no ranking/indexing/revenue guarantee |

Not applicable in the current single-language portfolio: segmented sitemap indexes,
language alternates, private/admin authentication implementation, product purchase
offers/prices, country doorway pages and Google's restricted Indexing API. These
were assessed, not silently omitted or presented as completed integrations.

## Related deliverables

- [Keyword research, intent map and competitor findings](SEO-KEYWORD-RESEARCH.md)
- [Programmatic architecture and content publishing](PROGRAMMATIC-SEO.md)
- [Maintenance, measurement, AI discovery and off-page work](SEO-MAINTENANCE.md)
- [Deployment, verification, IndexNow and rollback](SEO-DEPLOYMENT-CHECKLIST.md)

Older SEO documents are historical phase records; their analytics/count claims do
not supersede this release. The prior analytics-removal modifications and seven
untracked banner drafts were preserved. Approval to deploy is still required.
