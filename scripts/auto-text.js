// A first draft of an ad's words, read by macOS from the processed image. It needs proofreading.
//   node scripts/auto-text.js <slug>…
import { execFileSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'

for (const slug of process.argv.slice(2)) {
  const out = `sources/text/${slug}.json`
  if (existsSync(out)) { console.log(`${slug}: already has text, left alone`); continue }
  const view = `private/processed/${slug}-read.jpg`
  execFileSync('sips', ['-Z', '2000', `private/processed/${slug}.jpg`, '--out', view], { stdio: 'ignore' })
  const [w, h] = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', view], { encoding: 'utf8' }).match(/\d+(?=\n|$)/g).slice(-2).map(Number)
  const lines = JSON.parse(execFileSync('swift', ['scripts/read-ad.swift', view], { encoding: 'utf8' })).map((l) =>
    [Math.round((l.y + l.h * 0.8) * h), Math.round(l.h * h * 0.9), [[Math.round(l.x * w), Math.round((l.x + l.w) * w), l.text]]])
  writeFileSync(out, `{ "size": [${w}, ${h}], "levelled": true, "proofread": false, "lines": [\n${lines.map((l) => `  ${JSON.stringify(l)}`).join(',\n')}\n] }\n`)
  console.log(`${slug}: ${lines.length} lines`)
}
