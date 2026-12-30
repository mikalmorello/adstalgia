import { readFileSync } from 'node:fs'

const ads = JSON.parse(readFileSync(process.argv[2] ?? 'src/data/ads.json', 'utf8'))
const errors = []
const seen = new Set()
for (const ad of ads) {
  const id = ad.slug ?? '(no slug)'
  if (!/^[a-z0-9-]+$/.test(id) || seen.has(id)) errors.push(`${id}: slug must be unique, lowercase, with hyphens`)
  seen.add(id)
  for (const key of ['title', 'productType', 'text']) if (!ad[key]) errors.push(`${id}: missing ${key}`)
  if (!Number.isInteger(ad.year)) errors.push(`${id}: year must be a whole number`)
  if (!ad.appearances?.length) errors.push(`${id}: needs at least one comic it ran in`)
  if (ad.buyUrl && !ad.buyUrl.startsWith('https://')) errors.push(`${id}: buyUrl must be https`)
}
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${ads.length} ads checked`)
