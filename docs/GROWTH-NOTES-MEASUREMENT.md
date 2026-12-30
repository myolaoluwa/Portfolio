# Growth Notes measurement groundwork

This configuration is inactive by default outside Vercel production. It does not turn on existing sitewide analytics,
change Brevo, change Portlix, create a provider account, make payments, publish content,
send emails or introduce a new database. The owner-approved public website ID and endpoint are isolated in src/lib/growth-analytics-build.ts.

## Traffic-source convention
Use the existing checklist URL with one campaign tag on public posts:
`https://delightech.net/insights/business-growth-checklist?utm_source=instagram&utm_medium=organic&utm_campaign=growth_notes_30day`

Choose one exact lower-case source: instagram, tiktok, facebook, linkedin, reddit,
whatsapp, partner, newsletter, google, direct, unknown. Change source per platform;
medium labels may be organic, email or referral but are not transmitted. The module
sends only the allowlisted source and, if exactly matched, campaign growth_notes_30day.
Never include email, account IDs, names or private tokens in any URL. An unattributed
visit can be direct/untagged or unknown; browser privacy protections can remove referrers.
The label describes the current checklist visit, not lifetime/first-click attribution.

## Activation and rollback
The repo records DelighTech's existing Umami Cloud Hobby account and disabled legacy
portfolio integration. Confirm current account access, current free-plan quota and
retention, the existing website ID/domain ownership and active provider endpoint.
Official current collect endpoint: https://gateway.umami.is/api/send
(https://docs.umami.is/docs/api/sending-stats). The exact verified endpoint is the only accepted endpoint. Do not provision a paid plan,
copy API keys into public env vars, or use a different provider without approval.

Vercel production builds inject the verified public website ID, collector endpoint,
and enable switch into dedicated Growth-only variables via next.config.ts. Preview,
development, and missing/unknown deployment environments fail closed. No secret
or legacy sitewide setting is added or changed. Keep legacy
AnalyticsPreferences and PerformanceMetrics unmounted. The new UI appears only on
the checklist and only on the production domain when all three configuration values
are valid. It requires a new independent, unselected analytics choice; previously
granted portfolio analytics or newsletter consent is insufficient. Decline, privacy
signals, missing storage or invalid config result in no collection. Set GROWTH_ANALYTICS_ENABLED=false in the production build environment and rebuild
to disable promptly, or revert the isolated source activation commit. Clearing site storage also resets a choice.

Use an owner-approved test on the public page after release, with clearly labelled
test traffic, test both grant and decline, inspect the expected aggregate events and
no requests before consent. Distinguish test traffic from real results. If the provider
cannot be verified, leave off. Do not bypass ad blockers or consent.

## Funnel and attribution
- `growth_checklist_view`: consented checklist visit (once per component mount,
  not an identified person or reliable unique visitor). Provider-derived stats may
  differ because of network blocking, privacy signals and repetition.
- `growth_pdf_click`: click on the free PDF, **not** guaranteed completed downloads.
- `growth_signup_click`: click on the existing hosted form, **not** confirmation.
- `growth_enquiry_click`: click on the project enquiry link, **not** a submitted enquiry.
- Confirmed signups: authoritative Brevo dedicated list #3, confirmed double opt-in,
  excluding owner tests and unsubscribes according to reporting definition.
- Actual enquiries: verified Portlix/email records, excluding test, spam and duplicates.
- Actual sales: payment records (collected amount, currency, invoice/payment reference),
  not quotes, open rates, clicks or booked value.

Only the first four are per-source event counts in this release. Brevo and Portlix are
separate systems; their current form and consent settings remain unchanged. Source
cannot be assigned to each confirmed subscriber or enquiry simply because a click
occurred. No cross-site IDs, click fingerprinting, email pixels or inferred identity
joins. Ask customers a voluntary “How did you find DelighTech?” question during the
normal conversation or invoice process. Record a known, customer-provided source in
the private sales tracker; otherwise use unknown. Any future optional source field on
an external form requires approval and verification that it is saved correctly.

Weekly report: date/source | consented visits | PDF clicks | signup clicks | enquiry
clicks | confirmed signups (known only) | qualified enquiries (known only) | collected
sales (known only). Keep aggregate confirmed signups/enquiries/revenue in separate
totals and explicitly report unknown-source counts, not invented attribution.
Use clicks and actual replies for outcome analysis, not email opens as proof of reading.
Consent coverage is partial and no identity is transmitted or retained by the website;
do not extrapolate consenting visitors into total visits. The provider receives ordinary
network information including IP address/UA and may derive its own sessions; no
client distinct IDs are provided, no raw URL, form answers, contact info or screen
resolution are sent. Avoid claiming “anonymous” data.

## Review checks
Run lint, unit tests, typecheck, build and HTTP release tests with the switch off (default outside production). Build-configuration tests cover
production, preview, development, missing environment and the emergency disable flag.
The focused unit tests simulate collector calls to assert privacy and source labels; they
send no real telemetry. Verify with browser and actual account only after approval.
