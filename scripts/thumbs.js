// Makes the small AVIF pictures the home page shows, from the picture inside each public/art/<slug>.svg.
//   node scripts/thumbs.js [slug…]          (no slug: every ad)
// src/data/thumbs.json records each picture's shape, so the page can hold its place and load it only when near.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const ART = 'public/art'
const RECORD = 'src/data/thumbs.json'
const WIDTHS = [480, 800]

export async function thumbs(slugs) {
  const record = existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, 'utf8')) : {}
  await Promise.all(slugs.flatMap((slug) => {
    const [, picture] = readFileSync(`${ART}/${slug}.svg`, 'utf8').match(/href="data:image\/jpeg;base64,([^"]+)"/)
    return WIDTHS.map(async (width) => {
      const info = await sharp(Buffer.from(picture, 'base64')).resize({ width }).avif({ quality: 50, effort: 6 }).toFile(`${ART}/${slug}-${width}.avif`)
      if (width === WIDTHS.at(-1)) record[slug] = [info.width, info.height]
    })
  }))
  const sorted = Object.keys(record).sort().map((slug) => `  ${JSON.stringify(slug)}: ${JSON.stringify(record[slug])}`)
  writeFileSync(RECORD, `{\n${sorted.join(',\n')}\n}\n`)
}

if (process.argv[1]?.endsWith('thumbs.js')) {
  const wanted = process.argv.slice(2)
  await thumbs(wanted.length ? wanted : readdirSync(ART).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)))
}
