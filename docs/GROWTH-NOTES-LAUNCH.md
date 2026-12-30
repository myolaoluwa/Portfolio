# Growth Notes release
- Merge this branch only after the owner approves the review and preview checks. The existing deployment pipeline publishes the new resource, sitemap entry and Insights link; this does not replace the homepage or change the Portlix enquiry form.
- Expected URL: https://delightech.net/insights/business-growth-checklist
- The checklist and PDF are ungated. The signup link opens the owner-tested Brevo-hosted form, not an iframe. The protected form retains its existing consent checkbox, Turnstile challenge and email confirmation. No keys are stored in the site, no third-party form is requested before the visitor chooses the link, and self-audit answers stay in memory.
- Brevo list #3 is isolated from BizFlow. The owner's confirmed test subscriber must not be counted as an acquired lead. Keep the welcome workflow inactive until the production resource and download link have been checked. Activate only with owner approval; verify one welcome email to an authorized fresh test visitor, and do not re-trigger existing contacts.
- Post-merge verify production page, mobile, direct PDF and signup destination; check consent, unsubscribe and Brevo event records. No paid spend, analytics changes or outreach actions.
- To roll back, revert this isolated integration commit; do not delete the list or change unrelated existing routes.
