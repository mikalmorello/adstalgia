# Adstalgia

Old comic book ads, searchable. Working name. Early version with placeholder ads.

    npm install
    npm run dev

## Adding real ads

1. Put them in `private/ads.json`, in the same shape as `src/data/ads.json`. That folder is never committed.
2. `scan` and `art` take a full `https://` image address. `node scripts/upload-photos.js <photos>` makes them
   (settings in `private/cloudinary.json`: `cloudName` and an unsigned `uploadPreset`).
3. Set `"published": true` on the ones to show.
4. `node scripts/push-ads.js private/ads.json`

The first time, or when Google says the sign-in expired: `gcloud auth application-default login`.

## Ads readers send in

`node scripts/submissions.js` saves the waiting ones to `private/submissions/`, a photo and a text file each.
`node scripts/submissions.js --done <id>` removes one from the waiting pile once you have dealt with it.
To show one on the site, follow "Adding real ads" with its photo.

## Ads from camera photos
`sources/ads.json` lists each ad's original photo, corners and paper patch. `node scripts/reprocess.js [slug]` (macOS)
rebuilds the images from those originals; see `docs/image-processing.md`.
