import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

test('every ad picture has its small versions and a recorded shape', () => {
  const shapes = JSON.parse(readFileSync('src/data/thumbs.json', 'utf8'))
  const slugs = readdirSync('public/art').filter((f) => f.endsWith('-thumb.jpg')).map((f) => f.replace('-thumb.jpg', ''))
  for (const slug of slugs) {
    assert.ok(shapes[slug]?.every((n) => n > 0), `${slug}: run node scripts/thumbs.js ${slug}`)
    for (const size of [480, 800]) assert.ok(existsSync(`public/art/${slug}-${size}.avif`), `${slug}-${size}.avif`)
  }
})
