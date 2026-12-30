// Writes ads to Firestore. Add --dry-run to only print what would be written.
//   node scripts/push-ads.js private/ads.json   real ads, kept out of this public repo
//   node scripts/push-ads.js                    the placeholders in src/data/ads.json
// An ad from a file of your own is hidden unless it says "published": true.
// Needs one Google sign-in first: gcloud auth application-default login
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const PROJECT = 'adstalgia'
const SAMPLES = 'src/data/ads.json'
const file = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? SAMPLES
// Stops here on a bad ad, before anything is written.
execFileSync(process.execPath, ['scripts/validate-ads.js', file], { stdio: 'inherit' })
const ads = JSON.parse(readFileSync(file, 'utf8'))
const docs = ads.map(({ slug, ...ad }) => [`ads/${slug}`, { ...ad, published: file === SAMPLES || ad.published === true }])

if (process.argv.includes('--dry-run')) {
  docs.forEach(([path, data]) => console.log(path, JSON.stringify(data)))
} else {
  const { applicationDefault, initializeApp } = await import('firebase-admin/app')
  const { getFirestore } = await import('firebase-admin/firestore')
  initializeApp({ credential: applicationDefault(), projectId: PROJECT })
  const db = getFirestore()
  const batch = db.batch()
  docs.forEach(([path, data]) => batch.set(db.doc(path), data))
  await batch.commit()
}
console.log(`${docs.length} ads ${process.argv.includes('--dry-run') ? 'ready' : 'written'}`)
