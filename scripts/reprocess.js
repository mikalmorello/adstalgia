// Rebuilds processed ad images from the original camera photos listed in sources/ads.json.
//   node scripts/reprocess.js [slug…]          (no slug: every ad)
// Images go to private/processed/; ads with text in sources/text/ also get public/art/<slug>.svg.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { overlay } from './overlay.js'
import { thumbs } from './thumbs.js'

const record = JSON.parse(readFileSync('sources/ads.json', 'utf8'))
const wanted = process.argv.slice(2)
mkdirSync('private/bin', { recursive: true })
mkdirSync('private/processed', { recursive: true })
execFileSync('swiftc', ['-O', 'scripts/process-ad.swift', '-o', 'private/bin/process-ad'])

for (const [slug, ad] of Object.entries(record).filter(([slug]) => !wanted.length || wanted.includes(slug))) {
  const photo = ad.photo.replace(/^~/, homedir())
  if (!existsSync(photo)) { console.log(`${slug}: original not on this computer (${ad.photo})`); continue }
  const hash = createHash('sha256').update(readFileSync(photo)).digest('hex')
  if (ad.sha256 && ad.sha256 !== hash) console.log(`${slug}: warning, the original has changed since it was recorded`)
  const out = `private/processed/${slug}.jpg`
  const numbers = execFileSync('private/bin/process-ad', [photo, out, ad.mode, ...ad.corners, ...ad.paper].map(String), { encoding: 'utf8' }).trim().split(' ').map(Number)
  const [a, b, c, d, width, height] = numbers
  writeFileSync(`private/processed/${slug}.json`, JSON.stringify({ level: [a, b, c, d], width, height }))
  const text = `sources/text/${slug}.json`
  if (existsSync(text)) {
    overlay(slug, out, JSON.parse(readFileSync(text, 'utf8')), { level: [a, b, c, d], height })
    await thumbs([slug])
  }
  console.log(`${slug}: ${width} x ${height}`)
}
