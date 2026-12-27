# Controlled, data-driven SEO publishing

This is an extension of the existing site, not a bulk page generator or a CMS
migration. No new database, runtime library or AI publishing service is required.

## Architecture

| Content | Data source | Rendering | Publication / indexing control |
| --- | --- | --- | --- |
| Services | `src/lib/services.ts` | Seven service records reuse `ServicePage` | Add a real service record and route deliberately; route/metadata checks run before release |
| Projects | `src/lib/projects.ts` | Seven case studies use /work/[slug] | Actual projects only; approved product links and evidence retain their separate gates |
| Insights | `src/lib/insights.ts` | `/insights/[slug]` + `generateStaticParams` | Published, reviewed, valid dates/content; duplicate slugs/titles/descriptions fail closed; unknown/draft routes 404 |
| Solutions | `src/lib/solutions.ts` | New `/solutions/[slug]` static template | Approved, reviewed, valid slug, distinct intent/metadata, useful sections, project proof, buyer questions and related links |

`src/lib/seo-pages.ts` collects eligible destinations; `src/app/sitemap.ts` uses
that registry and emits no URLs when indexing is disabled. New solutions and
approved Insights automatically enter the build and sitemap. Metadata uses
`pageMetadata` for complete canonical, Open Graph and Twitter output. Existing
service/project URLs are preserved. No automatic slug changes or redirects.

## Production discovery

The 30 public pages include four solutions and three dedicated video pages.
Solutions link back from each service listed in their related links. Watch
pages use src/lib/films.ts for the player, VideoObject and video sitemap.
Preserve the actual publication date for each new film. Add a social card and
keyword mapping for every new page and update the production route test.

The operations workflow runs every six hours and on manual dispatch. After
production checks it compares public sitemap pages with a cached record of
successful IndexNow submissions. It requires matching INDEXNOW_KEY values in
Vercel production and GitHub Actions repository variables. The public key is
served at /indexnow-key.txt. A cache reset triggers an initial full sync.
The first sync and subsequent updates only submit canonical, indexable URLs.
Use npm run seo:indexnow -- --sitemap to preview the list without submitting.
Check Google coverage separately in the delightech.net Search Console property.

## Adding another legitimate solution

1. Check actual demand evidence and verified delivery capability. Map its cluster
   in `seo-keywords.json`. If an existing page answers the same question, improve
   that page instead of creating another route.
2. Add a `Solution` record initially with `publication: "draft"`, `reviewed: false`.
   Supply a unique slug, name, intent, title, description, H1, audience, introduction,
   substantive sections, actual linked project evidence, images/alt text, buyer
   questions, related links and an appropriate closing invitation.
3. Verify every claim, image right, customer permission and link. No price,
   result, client, office, integration or platform promise without real support.
4. A human reviews accuracy, differentiation and usefulness. The automated gate
   detects incomplete/duplicate records; it cannot establish truth or editorial
   merit. Only then set reviewed/approved. No minimum word count implies quality.
5. Add ordinary crawlable links from appropriate existing pages; the solution
   template does not silently insert every new page into the homepage. The SEO
   crawl must find it from `/`, or the orphan check fails.
6. Run lint, unit, build, production, SEO, responsive and accessibility checks.
   Inspect HTML with JavaScript disabled and a real browser. Check all new
   images, headings, booking actions and FAQs at mobile/desktop sizes.
7. After deployment, verify the public URL and review the next operations run.

Duplicate slug/title/description/heading/intent and repeated section bodies are
blocked for solutions. Editorial review must additionally identify paraphrased
duplication and overlapping intent. Site-wide metadata, internal-link and orphan
checks complement data validation. `npm run build` first runs the `prebuild`
content/keyword tests, so approved content without a keyword mapping or complete
existing service/project metadata cannot bypass those checks during a normal
Vercel npm build. Staging noindex is not authentication.

## Dates, removal and expansion

Keep existing URLs. Set article dates only for real publication/substantive edits;
undated services/solutions do not invent build-time freshness. Removing approval
removes a generated solution from routes and sitemap and yields 404 after rebuild.
Before removal, assess indexed traffic and choose a genuinely relevant 301/308
replacement if one exists; never redirect every deleted page to `/`.

Future candidates include workflow-specific or AI-integration services only when
real scope, differentiated examples and buyer evidence justify them. Country,
technology, “alternative to X,” feature and integration matrices are not automatic
expansion categories. [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
and [Bing guidance](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
take precedence over page-count goals.
