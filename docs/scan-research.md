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

## Suggested test
One ad (mustache, which has proofread words): flatbed 600 ppi, 1200 ppi and a close camera shot. Run each through
the current recipe, then a traced and a hand-redrawn version. Compare side by side at phone and desktop size.
Needs the comic and a scanner or camera.
