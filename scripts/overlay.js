// An ad as its processed picture with its own words laid invisibly on top, so they can be selected,
// copied and searched while the ad looks as printed. The words are typed and proofread by hand.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// text: { size: [w, h], levelled, lines: [[baseline, fontSize, [[left, right, words]]]] }
// Positions are in pixels of `size`. Unless `levelled`, they were measured before the print was levelled.
export function overlay(slug, image, text, { level, height }, show = false) {
  const [w, h] = text.size
  const small = `private/processed/${slug}-web.jpg`
  execFileSync('sips', ['-Z', '2000', '-s', 'formatOptions', '75', image, '--out', small], { stdio: 'ignore' })
  mkdirSync('public/art', { recursive: true })
  // A small picture for the wall of ads.
  execFileSync('sips', ['-Z', '800', '-s', 'formatOptions', '70', image, '--out', `public/art/${slug}-thumb.jpg`], { stdio: 'ignore' })
  const [a, b, c, d] = level.map((n) => (text.levelled ? 0 : (n * h) / height))
  const moved = (x, y) => { const u = x / w - 0.5, v = y / h - 0.5; return y + a * u + b * u * v + c * u * u + d * u * u * v }
  const words = text.lines.flatMap(([y, size, parts]) => parts.map(([left, right, s]) =>
    // The trailing space keeps words apart when copied.
    `<text x="${left}" y="${Math.round(moved((left + right) / 2, y))}" font-size="${size}" textLength="${right - left}" lengthAdjust="spacingAndGlyphs">${escape(s)} </text>`))
  writeFileSync(`public/art/${slug}.svg`, [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`,
    `<image width="${w}" height="${h}" preserveAspectRatio="none" href="data:image/jpeg;base64,${readFileSync(small).toString('base64')}"/>`,
    `<g fill="${show ? 'rgba(0,90,255,.55)' : 'transparent'}" font-family="serif" font-weight="700">`,
    ...words, '</g></svg>',
  ].join('\n'))
}
