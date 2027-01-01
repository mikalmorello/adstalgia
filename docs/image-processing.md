# Image processing: findings so far (2026-12-29)

## Goal
Each ad looks like the original, as crisp as if it had been made as vector art, with its own words
selectable and searchable inside the ad, and the same quality across the collection.

## Originals (owner, 2027-01-01)
Keep an original for each ad, so the modified version can be improved step by step or rolled back. A better
original, such as a higher fidelity scan, can replace it. The owner is not yet happy with how the modified
versions look.

## The method now in use (2026-12-30)
`node scripts/reprocess.js` rebuilds every ad from the camera originals listed in `sources/ads.json`:
square up the four corners, measure the paper colour from a blank patch and turn it white while keeping
the inks, darken faint print area by area (black headlines, photos and coloured ink are left as they are),
level sloping lines of print, then lay the ad's words invisibly on top.

- The full-size originals (6000 x 4000) made the difference. A copy shrunk for chat was far too soft.
- AI upscaling redraws small letters wrongly, so it is no longer used.
- Words: `sources/text/<slug>.json`. `scripts/auto-text.js` drafts them with the macOS text reader; drafts
  say `"proofread": false`. Proofread: mustache, karate, Charles Atlas.
- To try a better recipe later, change `scripts/process-ad.swift` and run the reprocess command.

## The X-Ray Specs reference (found online, analysis only, not for publishing)
- A 349 × 431 pixel PNG: a picture, not a vector file.
- Letters are uneven and differ from one instance to the next, so it was probably not retyped.
  It looks like a real printed ad with the paper evened out and the contrast raised. Not certain.
- It is barely wider than our mustache crop (306 pixels) yet far sharper, so sharpness of the
  source and cleanup matter more here than pixel count alone.

## Next
1. Proofread the other seven ads' words.
2. Some small letters are broken in the print itself (Mellinger, karate); darkening cannot restore them.
3. Unwarp curved pages if any ad still looks bent.
4. Back up the camera originals: the record points to them but does not copy them.

## Notes from the search
- Tracers (Potrace, VTracer) work best from high resolution input.
- TeX Gyre Schola is a free Century Schoolbook clone, a closer match for comic-ad body type (not downloaded).
