// Copies ads.json into Firestore as published ads. Add --dry-run to only print what would be written.
// Needs one Google sign-in first: gcloud auth application-default login
import { readFileSync } from 'node:fs'

const PROJECT = 'adstalgia'
const ads = JSON.parse(readFileSync('src/data/ads.json', 'utf8'))
const docs = ads.map(({ slug, ...ad }) => [`ads/${slug}`, { ...ad, published: true }])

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
