// Checks firestore.rules against a local emulator. Run with: npm run test:rules (needs Java)
import { submission } from '../src/lib/submission.js'

const host = process.env.FIRESTORE_EMULATOR_HOST
if (!host) throw new Error('No emulator running. Use npm run test:rules')

const base = `http://${host}/v1/projects/demo-adstalgia/databases/(default)/documents`
const admin = { Authorization: 'Bearer owner' } // the emulator lets this skip the rules
const call = (path, method = 'GET', body, headers = {}) =>
  fetch(base + path, { method, headers, body: body && JSON.stringify(body) })
const ad = (published) => ({ fields: { published: { booleanValue: published } } })

for (const [path, data] of [['/ads/shown', ad(true)], ['/ads/hidden', ad(false)]]) {
  const res = await call(path, 'PATCH', data, admin)
  if (!res.ok) throw new Error(`Setup failed for ${path}: ${res.status}`)
}

const onlyPublished = { fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } } }
const query = (where, limit) => ({ structuredQuery: { from: [{ collectionId: 'ads' }], where, limit } })

const cases = [
  ['read a published ad', 200, '/ads/shown'],
  ['list published ads', 200, ':runQuery', 'POST', query(onlyPublished, 24)],
  ['list past the limit', 403, ':runQuery', 'POST', query(onlyPublished, 25)],
  ['list with no limit', 403, ':runQuery', 'POST', query(onlyPublished)],
  ['list every ad', 403, ':runQuery', 'POST', query(undefined, 24)],
  ['read an unpublished ad', 403, '/ads/hidden'],
  ['add an ad', 403, '/ads/new', 'PATCH', ad(true)],
  ['change an ad', 403, '/ads/shown', 'PATCH', ad(false)],
  ['delete an ad', 403, '/ads/shown', 'DELETE'],
  ['read something else', 403, '/other/thing'],
]

// Sending an ad in: the submission and the waiting count go in one write.
const root = 'projects/demo-adstalgia/databases/(default)/documents'
const sendIn = (body) => call(':commit', 'POST', body)
const id = (n) => String(n).padStart(32, '0')
const good = (n) => submission(root, id(n), { photo: 'AAAA', about: 'Sea monkeys', comic: '', credit: '' })
const edit = (body, change) => (change(body.writes), body)
const submissions = [
  ['send an ad', 200, good(1)],
  ['send a second ad', 200, good(2)],
  ['reuse an id', 403, good(2)],
  ['skip the count', 403, edit(good(3), (w) => w.pop())],
  ['raise the count alone', 403, edit(good(3), (w) => w.shift())],
  ['two ads for one count', 403, edit(good(3), (w) => w.push(good(4).writes[0]))],
  ['raise the count by two', 403, edit(good(3), (w) => { w[1].updateTransforms[0].increment.integerValue = '2' })],
  ['lower the count', 403, edit(good(3), (w) => { w[1].updateTransforms[0].increment.integerValue = '-1' })],
  ['oversized photo', 403, edit(good(3), (w) => { w[0].update.fields.photo.bytesValue = Buffer.alloc(900001).toString('base64') })],
  ['largest photo', 200, edit(good(3), (w) => { w[0].update.fields.photo.bytesValue = Buffer.alloc(900000).toString('base64') })],
  ['extra field', 403, edit(good(5), (w) => { w[0].update.fields.published = { booleanValue: true } })],
  ['photo not their own', 403, edit(good(5), (w) => { w[0].update.fields.ownPhoto.booleanValue = false })],
  ['no description', 403, edit(good(5), (w) => { w[0].update.fields.about.stringValue = '' })],
]
cases.push(
  ['read a submission', 403, `/submissions/${id(1)}`],
  ['list submissions', 403, ':runQuery', 'POST', { structuredQuery: { from: [{ collectionId: 'submissions' }], limit: 1 } }],
  ['delete a submission', 403, `/submissions/${id(1)}`, 'DELETE'],
  ['change a submission', 403, `/submissions/${id(1)}?updateMask.fieldPaths=about`, 'PATCH', { fields: { about: { stringValue: 'x' } } }],
  ['read the count', 403, '/counters/submissions'],
)

let failed = 0
for (const [name, want, body] of submissions) {
  const got = (await sendIn(body)).status
  if (got !== want) failed++
  console.log(`${got === want ? 'ok  ' : 'FAIL'} ${name}: ${got}`)
}
// A full pile turns new ones away.
await call('/counters/submissions', 'PATCH', { fields: { waiting: { integerValue: '200' }, last: { stringValue: id(3) } } }, admin)
const full = (await sendIn(good(6))).status
if (full !== 403) failed++
console.log(`${full === 403 ? 'ok  ' : 'FAIL'} send when 200 are waiting: ${full}`)

for (const [name, want, path, method, body] of cases) {
  const got = (await call(path, method, body)).status
  if (got !== want) failed++
  console.log(`${got === want ? 'ok  ' : 'FAIL'} ${name}: ${got}`)
}
process.exit(failed ? 1 : 0)
