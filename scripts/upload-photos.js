// Puts photos of ads on Cloudinary and prints their addresses for private/ads.json.
//   node scripts/upload-photos.js <photo or folder> [...]
// Add --dry-run to convert without uploading. Originals are never changed. Uses macOS `sips`.
// Settings live in private/cloudinary.json: { "cloudName": "...", "uploadPreset": "..." }
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, extname, join } from 'node:path'

const PHOTO = /\.(jpe?g|png|heic|tiff?)$/i
// Well inside the free plan's limits of 10 MB and 25 megapixels per image.
const LONGEST_SIDE = '2400'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const photos = args
  .filter((a) => !a.startsWith('--'))
  .flatMap((path) => (statSync(path).isDirectory() ? readdirSync(path).map((f) => join(path, f)) : [path]))
  .filter((path) => PHOTO.test(path))
if (!photos.length) {
  console.error('Give at least one photo or folder of photos.')
  process.exit(1)
}

const settings = dryRun ? {} : JSON.parse(readFileSync('private/cloudinary.json', 'utf8'))
const work = mkdtempSync(join(tmpdir(), 'ads-'))
try {
  for (const photo of photos) {
    const name = basename(photo, extname(photo)).toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const jpeg = join(work, `${name}.jpg`)
    const sizes = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', photo], { encoding: 'utf8' })
    const longest = Math.max(...[...sizes.matchAll(/pixel\w+: (\d+)/g)].map((m) => Number(m[1])))
    const resize = longest > Number(LONGEST_SIDE) ? ['-Z', LONGEST_SIDE] : []
    execFileSync('sips', ['-s', 'format', 'jpeg', ...resize, photo, '--out', jpeg], { stdio: 'ignore' })
    if (dryRun) {
      console.log(`${photo} -> ${name}.jpg, ${Math.round(statSync(jpeg).size / 1024)} KB`)
      continue
    }
    const form = new FormData()
    form.set('upload_preset', settings.uploadPreset)
    form.set('public_id', `adstalgia/${name}`)
    form.set('file', new Blob([readFileSync(jpeg)], { type: 'image/jpeg' }), `${name}.jpg`)
    const response = await fetch(`https://api.cloudinary.com/v1_1/${settings.cloudName}/image/upload`, { method: 'POST', body: form })
    const result = await response.json()
    if (!response.ok) throw new Error(`${photo}: ${result.error?.message ?? response.status}`)
    console.log(`${photo} -> ${result.secure_url}`)
  }
} finally {
  rmSync(work, { recursive: true })
}
