# Image processing: findings so far (2026-12-29)

## Goal
Each ad looks like the original, as crisp as if it had been made as vector art, with its own words
selectable and searchable inside the ad, and the same quality across the collection.

## Methods tried on the mustache ad
| Method | Result |
| --- | --- |
| AI upscale | Sharper, but redraws small letters wrongly. |
| Retyped in web fonts, face traced | Crisp and selectable, but visibly different from the original. |
| Whole ad traced, hidden text on top | Keeps the original shapes; loses some periods and commas at this resolution. |
| Cleaned photo, hidden text on top | Most faithful, not vector. |

None has been approved. The live mustache ad is still the retyped version.

## Text reading
The reader built into macOS (`scripts/read-ad.swift`, free, nothing uploaded) got 111 of 139 words
right on the soft mustache photo, and nearly all on a sharp example. Words need proofreading.

## The X-Ray Specs reference (found online, analysis only, not for publishing)
- A 349 × 431 pixel PNG: a picture, not a vector file.
- Letters are uneven and differ from one instance to the next, so it was probably not retyped.
  It looks like a real printed ad with the paper evened out and the contrast raised. Not certain.
- It is barely wider than our mustache crop (306 pixels) yet far sharper, so sharpness of the
  source and cleanup matter more here than pixel count alone.

## Next
1. Get an ad as an original camera file or a 600 dpi scan, not an image pasted into chat.
2. Clean it (even paper, raised contrast), then trace, and compare with the reference.
3. If letters are still rough: build a font from the ad's own letters, averaging repeats of each one.

## Notes from the search
- Tracers (Potrace, VTracer) work best from high resolution input.
- TeX Gyre Schola is a free Century Schoolbook clone, a closer match for the body type (not downloaded).
