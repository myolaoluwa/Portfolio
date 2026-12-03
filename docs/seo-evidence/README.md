# SEO test evidence

Generated reports for the reviewed local build. These contain public page
metadata and synthetic browser diagnostics, not visitor analytics or private
account exports. Preserve the original Search Console workbooks separately;
do not copy them into the public repository.

Regenerate with the local production server running and the appropriate Chrome
executable configured:

```
BASE_URL=http://localhost:3123 SEO_REPORT=docs/seo-evidence/audit-final.json npm run test:seo
BASE_URL=http://localhost:3123 SEO_REPORT=docs/seo-evidence/lab-final.json npm run test:seo-lab
```

Run laboratory sampling separately from other browser/build jobs. It does not
measure real-user INP or prove a 75th-percentile Core Web Vitals pass. See
`../SEO-AUDIT.md` for initial results, intermediate test failures and limitations.
