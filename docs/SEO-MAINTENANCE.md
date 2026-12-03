# SEO operations and authority development

## Measurement without visitor tracking

The owner has disabled optional analytics and preference UI. Do not re-enable
Umami, event collection, consent prompts or Web Vitals collection as an SEO fix.
Existing adapter code is dormant and tested; legacy `.env` values do not mount it.
Search Console/Bing webmaster reports and manual enquiry records provide a
measurement framework without introducing browser tracking. A Calendly-link click
is not a completed booking; an email click is not a qualified lead.

Monthly worksheet (record real values, not estimates): reporting interval,
deployment/change dates, Search Console clicks/impressions/CTR/position, branded
versus service queries, landing pages, indexed canonical URLs, country/device,
received enquiries, qualified opportunities, confirmed calls, and consent-free
field CWV availability. Leave unavailable values blank, not zero. Track lead
source only when voluntarily supplied; do not store private enquiry contents in Git.

## Cadence

| When | Action |
| --- | --- |
| Each content change | Verify factual claims and permissions, update keyword mapping, preserve URL, run publication gates and route/link checks |
| Each release | Lint, unit tests, build, production checks, SEO crawl, mobile/browser/accessibility regressions and dependency audit |
| After approved deployment | Confirm apex/www HTTPS behavior, sitemap, robots, new URL HTML/headers, contact paths and privacy state |
| Weekly initially | Check Search Console/Bing crawl/index exclusions, security/manual actions and failed operational/quality workflows |
| Monthly | Review 28/90-day trends, service-intent queries, countries, new enquiries, external links and content usefulness |
| Quarterly or significant changes | Comparable lab performance tests, field CWV if available, editorial/competition review, dependency and accessibility review |

Search Console: use the existing `sc-domain:delightech.net` property. Inspect a
specific excluded canonical URL and its actual reason; compare live and indexed
tests and Google-selected canonical. Redirected URLs are normally excluded; do
not make every alternative indexable. Discovered/crawled-not-indexed is not proof
of a broken sitemap. Check usefulness, duplication, ordinary incoming links and
server availability. Request indexing for meaningful changes sparingly, not as
a ranking tactic. A submitted request or valid sitemap is not confirmed indexing.

Bing: add/import the site in the owner's account, verify using an actual token or
authorized DNS method, submit the same sitemap, then inspect reports. The Bing
help site required JavaScript during this research; no account was accessed and
current account UI has not been verified. Optional IndexNow tooling is prepared,
not submitted. See the deployment checklist.

## Performance and media

Run `test:seo-lab` using the same browser, machine, network/CPU profile and origin
before/after changes. Its custom Chrome lab results are not Lighthouse scores or
75th-percentile field CWV. No INP claim is made from an idle lab visit or TBT.
Check PageSpeed/Search Console for field data only if a sample exists; “no data”
is not a pass. Preserve deferred portrait/video loading, responsive screenshots,
optimized hero priority and reduced-motion behavior. Do not preload every video.
Review captions only against actual audio. No invented video transcript or upload
date is acceptable. Incidental project films do not require a fabricated watch
page just to chase video indexing.

## Legitimate off-page opportunities

This is an action list, not completed outreach or a backlink audit. No accounts,
messages, profile edits, paid services or directory submissions were made.

1. Ask the two author-site owners, through an approved conversation, whether an
   optional factual build credit is appropriate. Do not add credits to their sites
   or require followed links without approval. Real reader-facing value first.
2. Align the Cashflow official website and Google Play publisher information with
   actual DelighTech ownership, if the owner authorizes those separate changes.
   The portfolio should not replace Cashflow's product site for app-purchase intent.
3. Consider a [Clutch business profile](https://clutch.co/get-listed) for relevant
   buyer discovery. The inspected basic tier does not promise a directory-page
   website link; do not buy verification merely for backlinks or copy testimonials.
4. Consider [Product Hunt](https://www.producthunt.com/) for an actual supported
   product launch, not repeated portfolio spam. Prepare a demo and clear ownership;
   third-party reviews/engagement must be genuine.
5. Use the owner's approved professional profiles to share original summaries
   linking to canonical Insights articles. No automatic cross-posting or promises
   that social engagement directly raises rankings.
6. Author/publishing communities are relevant places to contribute useful book-site
   planning guidance when their rules allow. Reedsy was considered but its primary
   page was unavailable to the research tool; verify provider eligibility before
   treating it as a listing opportunity.
7. A [Google Business Profile](https://support.google.com/business/answer/3038177)
   may be appropriate because the owner reports meeting clients in person. Verify
   actual office/service-area eligibility first. Use only the real business and
   location; do not claim virtual USA/UK offices, create foreign map listings or
   try to take over the unrelated Delightech Plc profile.

Avoid link packages, PBNs, automated submissions, paid dofollow arrangements,
fake ratings and reciprocal-link quotas. Sponsorship links must be appropriately
qualified. Build authority through actual work and useful information.

## AI search and crawler policy

Keep useful public HTML, accurate organization/project relationships, direct
answers and real links. Reviewed official documentation:
[Google AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide),
[OpenAI crawler overview](https://developers.openai.com/api/docs/bots), and
[Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).
OAI-SearchBot concerns search discovery; GPTBot concerns model training.
PerplexityBot concerns search discovery. These are not interchangeable permissions.
No AI-training policy was changed: the existing production wildcard allow rule
is preserved. No mandatory `llms.txt`, fake AI citations, crawler-specific content
or guaranteed inclusion claims were added. Review any future bot-specific or
firewall changes separately with owner approval.
