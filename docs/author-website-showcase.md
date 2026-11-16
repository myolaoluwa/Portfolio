# Author website showcase — local review

This is an unpublished enhancement to the existing portfolio, not a replacement
of the cinematic opening or app projects. The owner supplied both project URLs
and requested a preview before any commit/push.

## Inspected examples

- Edmund Spencer Katso: https://www.edmundspencerkatso.com/ — author biography,
  book catalogue and individual book pages. The inspected first-book page
  presents direct ebook ordering plus paperback/hardcover links to Amazon.
- P.J. Ray: https://comonline.vercel.app/ — author/memoir presentation,
  book information and ordering links to the paperback on Amazon. The owner
  supplied this deployment URL; do not invent a permanent domain.

Screenshots are actual desktop/mobile browser captures, optimized to four WebP
assets under `public/media/websites/` (approximately 190 KB total). They are
lazy-loaded with responsive delivery. They are not generated mock interfaces.
No checkout, payment, ebook delivery, Amazon order or sales metric was tested
or inferred. No testimonial, client engagement type or commercial result was
invented. Confirm publishing approval before release.

## Presentation and checks

The homepage introduces author/business websites in its opening copy, links
directly to website and application categories, and presents both website
examples before the existing five app cards. Each example includes a desktop
and mobile view, demonstrated capabilities, reader journey and external visit
links. The business-website service links back to these examples.

`npm run test:websites` checks two cards, four loaded previews, external
destinations, category anchors, service proof links, retained app cards,
horizontal overflow and automated axe A/AA at 320, 390, 768 and 1440px. It also
checks that the content works without JavaScript. It never submits analytics
events or follows purchase links. Review physical devices and approved wording
before publishing; automated checks do not certify accessibility or outcomes.
