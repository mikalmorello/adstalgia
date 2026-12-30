// Checks firestore.rules against a local emulator. Run with: npm run test:rules (needs Java)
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

let failed = 0
for (const [name, want, path, method, body] of cases) {
  const got = (await call(path, method, body)).status
  if (got !== want) failed++
  console.log(`${got === want ? 'ok  ' : 'FAIL'} ${name}: ${got}`)
}
process.exit(failed ? 1 : 0)
