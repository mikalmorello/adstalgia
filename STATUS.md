# Status

## Done
- Basic site with 6 placeholder ads: home list with search and filters, ad page, contact page, rights page.
- Database rules for `ads`, tested locally (`npm run test:rules`).
- 2026-12-29: Firebase project `adstalgia` created (Analytics off, free Spark plan, no card). Firestore in
  production mode, location `nam5` (US). `firestore.rules` published from the console and checked signed out:
  a published list of 24 is allowed (empty so far); 25, no limit, unfiltered, writes and other collections are refused.
  Not checked live: reading a single ad (there is no data yet).

- 2026-12-29: repo made public, GitHub Pages on (source: GitHub Actions). Pushing to `main` deploys.
  Live with placeholder ads: https://mikalmorello.github.io/adstalgia/
- 2026-12-29: the site reads ads from Firestore, with the placeholders as fallback. The 6 placeholders are
  in the database (`node scripts/push-ads.js`). Search and filters cover only the ads loaded so far.
- 2026-12-29: decided not to use CAPTCHA, so no App Check. The rules still block changes and cap each request
  at 24 ads, but a script can read every published ad page by page.
- 2026-12-29: first 10 ads (one comic page) typed up and in the database, hidden. From Chamber of Chills #9,
  March 1974. Four picks have images on Cloudinary (folder `adstalgia`). Still needed: page number, a rights
  check, and a look at the ad types.
- 2026-12-29: four ads are live (drafting kits, mustache, magic shop, social security plates). The six
  placeholders are hidden in the database and remain only as the fallback.
- 2026-12-29: first design pass (AI proposal, to react to), tagline "from the back of the comic", and a
  "Surprise me" button. Images are flattened (`scripts/flatten.swift`) and cleaned up. The design is now
  typographic, black on white. The mustache ad is redrawn in vector (`scripts/redraw-mustache.py`); the other
  three still need redrawing to match.

- 2026-12-29: mustache ad now shows the cleaned, straightened photo from the camera original with its words
  selectable on top (owner's pick). Originals are in the owner's Photos folder (6000 x 4000).
- 2026-12-30: ten ads rebuilt from the camera originals (paper white, ink colours kept, selectable words).
  `sources/ads.json` records each original photo and its corners; `node scripts/reprocess.js` rebuilds them.
  Words are proofread for the mustache, karate and Charles Atlas ads.
- 2026-12-30: words for the other seven ads proofread against the images (AI), and the Moto-X picture height
  fixed, and published (pictures and database search text).
  Before showing the site around: check rights (the notes say Charles Atlas has sued before).
- 2026-12-31: the home page shows small AVIF pictures (`scripts/thumbs.js`, run by `reprocess.js`) and loads
  them as they come near the screen. Browsers without AVIF still get the older `-thumb.jpg`. The full ad and
  the original scan on each ad's page are unchanged.
- 2026-12-31: readers can send in an ad with a photo (`/submit`). Nothing they send shows on the site. Review with
  `node scripts/submissions.js`. Design and limits: `openspec/changes/reader-submissions/`.

## Open decisions
- Home page layout.
- Filters: product type and decade are a proposal.
- Rights page wording is a draft.

## Next
- [ ] Look at the basic version and say what to change
- [ ] Review the first 10 ads, then show them
- [ ] Analytics, with a consent notice
- [ ] Check rights for the first ads before showing the site around

## Phase two
- [ ] Limit AI and bot collection (no CAPTCHA)
