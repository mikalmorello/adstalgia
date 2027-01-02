# Scan quality: research (2027-01-01)

Supports whatever look the owner chooses. Nothing here is decided. Findings come from search-result summaries of
the sources, not a full reading, and nothing was tested on our own ads. What we do today: `image-processing.md`.

## Recommendation (proposal)
Build in layers, each rebuildable from the untouched original:

1. **Capture:** more real detail first. Flatbed scan at 600 ppi or higher, saved as TIFF.
2. **Clean image:** even out the paper, treat printed dots only where there are tints, leave black line art sharp.
3. **Real text:** keep proofread words as data, laid over the image. Never trust unchecked text recognition.
4. **Vector:** a redrawn version per ad, made or checked by a person, with real type. Auto-trace only as a draft.

## Capture
- US federal digitizing guidelines (FADGI) set resolution by the smallest letter that matters. One secondary table
  gives 400 ppi for letters 1 mm and up. Comic ad small print is near that size, so 600 ppi leaves headroom.
  [FADGI](https://www.digitizationguidelines.gov/guidelines/digitize-technical.html)
- A Library of Congress study found 400 ppi kept the detail of the illustration types it tested.
  [LoC](https://loc.gov/preservation/resources/rt/illbk/ibs2.html)
- A camera can match this with even light and a copy stand. Polarizing filters cut glare; lenses are softer at
  the edges. [Copy stand](https://en.wikipedia.org/wiki/Copy_stand)
- Estimate from `sources/ads.json`: a full-page camera photo gives about 400 ppi. Filling the frame with one ad
  would give much more.

## Printed dots
- In color comics the black lines and lettering are usually solid ink, and the other colors are dot screens. That
  allows treating them separately. [Kopf and Lischinski, SIGGRAPH Asia 2012](https://pages.cs.huji.ac.il/danix-lab/cglab/projects/comics)
- Dot-removal filters work by blurring, so use them only on tinted areas. [Scantips](https://www.scantips.com/basics6b.html)

## Vector versions
- [Potrace](https://en.wikipedia.org/wiki/Image_tracing) traces black and white only.
  [VTracer](https://github.com/visioncortex/vtracer) handles color and has a preset for unevenly lit scans.
- Tracing copies the dots, noise and broken letters, so clean first. It suits bold line art. Inferred, not from a
  direct comparison: areas that depend on tone need redrawing by hand.

## Selectable text
- Invisible text over an image is a standard method ([OCRmyPDF](https://github.com/mkyt/OCRmyPDF-AppleOCR)).
  Recognition errors stay hidden unless someone proofreads.

## AI upscaling
- Generative upscalers can change or invent text ([study](https://arxiv.org/html/2507.14367v2)). This matches what
  we saw. Keep them out of anything presented as the original.

## AI and Adobe tools (added 2027-01-01)
The useful split: let AI judge and check (pick settings per ad, draft a trace, proofread text against the scan),
and be careful letting it draw.
- Illustrator's generative "Concept to Vector" reinterprets the image, so it may change the art.
  [Adobe](https://helpx.adobe.com/illustrator/desktop/use-generative-ai/generate-vector-artwork-from-images.html)
- Illustrator's Image Trace follows the pixels and reportedly can be scripted (not verified).
  [Adobe](https://helpx.adobe.com/illustrator/desktop/manage-objects/traces-mockups-symbols/image-trace-best-practices-and-limitations.html)
- Vectorizer.AI is a machine-learning tracer, paid (about $9 to $10 a month, per third-party reviews), with a
  3 megapixel input limit. [Review](https://sitecurio.com/tools/vectorizerai/)
- An Adobe connector is available for Claude. What it can do with these scans is not tested.
- Photoshop dot removal and upscaling were not researched.

## What others have done (added 2027-01-01)
Owner's limit: nothing paid through Adobe. Search summaries only; none compares methods rigorously on comics.
- **Digital Comic Museum scanners** use the scanner's descreen setting against moire, and report that auto-levels
  is unreliable on yellowed pages. [Scanning tutorial](https://digitalcomicmuseum.com/forum/index.php?topic=1826.0)
- **Whitening:** set the white point by hand from a blank area, such as the gutter, and do not over-process.
  [CBZ cleanup](https://www.instructables.com/Cleaning-up-scans-for-a-CBZ-file-using-Photoshop/)
- **A vintage ad, cleaned and traced:** Wondermark cleaned a scanned magazine ad in Photoshop, then traced it in
  one color. The slightly irregular lettering kept the old look. [Case study](https://wondermark.com/emergency-beard/)
- **Redraws:** one vintage print guide prefers redrawing over auto-trace, which turns damage into specks, with
  one flat color per ink. [Guide](https://vectornprint.com/blog/recreate-vintage-t-shirt-design-from-old-shirt)
- **Free dot removal:** the G'MIC Descreen filter in GIMP (rating from a promotional blog).
  [Article](https://moireremoval.com/blog/gimp-moire-removal) Descreening blurs, so protect text first.

## Proposed process
1. Scan at 600 ppi, with and without the scanner's descreen setting.
2. Straighten, then set white from a blank patch.
3. Remove dots from tinted areas only.
4. Keep that as the clean image; lay proofread text over it.
5. Where worth it, make a vector: trace the clean image, then fix lettering by hand.

## Suggested test
One ad (mustache), one scan, compared side by side at phone and desktop size:
A. today's recipe. B. descreen in GIMP or Photoshop, then levels. C. B plus Illustrator Image Trace.
D. a hand redraw. Judge: sharpness, true to the original, lettering, and time per ad.
Needs the comic and a scanner or camera.

## Automated options (2027-01-02)
Owner: hand work will not scale to hundreds of ads. The process has to run in batches, with the owner checking only
what is flagged. From search summaries; nothing here is tested.

**Finding:** no ready-made tool or Adobe extension was found that restores comic ads end to end. Big reprint lines
rebuild pages by hand. The practical route is a pipeline of our own, extending `scripts/reprocess.js`.

### Proposed pipeline (per ad, unattended)
1. Crop, straighten, whiten paper: already in `reprocess.js`.
2. Remove printed dots: try [deep-descreen](https://github.com/curegit/deep-descreen) (free, experimental).
3. Restore: try DocRes, as used by [clean-scan](https://github.com/baamaboi/clean-scan) (built for text books).
4. Draft the words: `auto-text.js`; Claude compares them with the image and flags doubts.
5. Check: Claude compares result with original and flags changed or broken areas for the owner.

### Candidates to borrow from
- [Comic-Scroll](https://github.com/gregorymllr1/Comic-Scroll): comic scan cleanup, does not redraw lettering.
- [barks-comic-building](https://github.com/glk1001/barks-comic-building): staged batch restore and upscale of comics.
- [ScanTailor Advanced](https://github.com/4lex4/scantailor-advanced): batch deskew and cleanup.

### Adobe
- Photoshop Actions with File > Automate > Batch run a recipe over a folder; no credits.
- [BatchTrace](https://github.com/creold/illustrator-scripts/blob/master/md/Item.md), a free Illustrator script, traces
  a folder. Custom preset color settings may not apply.
- Generative Upscale uses credits and can redraw letters: leave it out.
- The [Adobe connector for Claude](https://blog.adobe.com/en/publish/2026/04/28/adobe-for-creativity-connector) is
  free to start; reviewers describe mostly Express-level editing. No vectorizing confirmed.

### Limits
- Capture stays manual; flat, even, high-resolution photos are what the rest depends on.
- Rebuilding letters by AI risks changing the ad. Flag these; do not auto-accept them.

### Test (owner, 2027-01-02)
One or two ads. The owner is not happy with today's quality, so compare different approaches, with today's result
only as the baseline:
- A better capture (flatbed, 600 ppi or higher) against today's camera photo.
- Dot removal and restoration by model, starting from the untouched original, not from `reprocess.js` output.
- A traced vector version, and one with the lettering reset in real type.

