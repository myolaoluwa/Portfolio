# DelighTech studio handoff

## Production content

The 36-second silent studio reel lives at public/media/studio-reel.mp4. The hero loads it only on request. To rebuild it, set BASE_URL to the production preview running locally and FFMPEG to the ffmpeg executable, then run node scripts/studio-reel.cjs. The edit uses docs/DelighTech-tour.mp4, the three product films, website captures and Portlix screens.

The portrait is an edited studio composition based on the owner's supplied photograph. Review the likeness before publication. Service previews are interactive samples. The subscription prices, website examples, checkout, bookings and automation paths are illustrative. They do not process payments, reserve dates or contact external systems.

The floating studio is original concept artwork. The scene picker changes only the backdrop. Labs contains local scripted examples with no external submissions, AI calls, or bookings. The UGC example is a storyboard. The four reader paths are illustrative and the cashbook exercise uses sample data. The Cashflow gallery retains the existing web and Android captures. Check these against the release used by customers before launch.

For the next content pass, supply short vertical UGC exports with captions, permission to show each clip, approved client quotes with attribution, and any measured outcomes with a date range and a source. No quote or performance metric is required to render the site.

## Enquiries

The homepage loads the same Portlix form when a visitor opens Send an enquiry. Collapsing it preserves the current draft until navigation or reload.

The /start page embeds https://portlix.site/e/delightech/embed. Portlix handles delivery to its inbox. Visitors can also email the studio directly. Visitors can copy a suggestion and paste it into their message. Verify the recipient name and inbox with an approved test submission before launch.

## Verification

Run node tests/premiere-audit.cjs for the showreel, alternate views, Portlix embed and service previews. Run node tests/flight-audit.cjs for Pip's studio, selected work, tree and contact landings. The Portlix checks need internet access and never send the form.

Run npm run lint, npm run test:unit and npm run build. With the resulting server running, set BASE_URL to its origin. Set CHROME_PATH if using installed Chrome. Run node tests/studio-audit.cjs, node tests/courier-audit.cjs and the landing, proof, services and usability npm tests. The browser tests do not transmit a real enquiry.

Rebuild the six-page PDF with node scripts/studio-deck.mjs when the studio details or projects change. Verify the production URL in the script before publishing.
