// Ads readers have sent in. Nothing here is public until you add it as an ad yourself.
//   node scripts/submissions.js              saves the waiting ones to private/submissions/
//   node scripts/submissions.js --done <id>  removes one from the waiting pile, for good
// Needs one Google sign-in first: gcloud auth application-default login
import { mkdirSync, writeFileSync } from 'node:fs'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

const FOLDER = 'private/submissions'
initializeApp({ credential: applicationDefault(), projectId: 'adstalgia' })
const db = getFirestore()

if (process.argv[2] === '--done') {
  const id = process.argv[3]
  if (!/^[a-f0-9]{32}$/.test(id ?? '')) throw new Error('Give the id of the submission, as listed.')
  const ref = db.doc(`submissions/${id}`)
  await db.runTransaction(async (t) => {
    if (!(await t.get(ref)).exists) throw new Error(`No submission ${id} is waiting.`)
    t.delete(ref)
    t.update(db.doc('counters/submissions'), { waiting: FieldValue.increment(-1) })
  })
  console.log(`${id} removed`)
} else {
  const { docs } = await db.collection('submissions').orderBy('sent').get()
  if (docs.length) mkdirSync(FOLDER, { recursive: true })
  for (const doc of docs) {
    const { photo, sent, about, comic, credit } = doc.data()
    // The rules can't tell what the bytes are, so anything that isn't a JPEG is not saved.
    const isJpeg = photo[0] === 0xff && photo[1] === 0xd8 && photo[2] === 0xff
    if (isJpeg) writeFileSync(`${FOLDER}/${doc.id}.jpg`, photo)
    writeFileSync(`${FOLDER}/${doc.id}.json`, `${JSON.stringify({ about, comic, credit, sent: sent.toDate() }, null, 2)}\n`)
    console.log(`${doc.id}  ${JSON.stringify(about)}${isJpeg ? '' : '  (not a photo, skipped)'}`)
  }
  console.log(docs.length ? `${docs.length} waiting, saved in ${FOLDER}` : 'Nothing waiting')
}
