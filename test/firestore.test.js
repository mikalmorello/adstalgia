import { test } from 'node:test'
import assert from 'node:assert/strict'
import { adFrom } from '../src/lib/firestore.js'

test('a database document becomes a plain ad', () => {
  const document = {
    name: 'projects/p/databases/(default)/documents/ads/sea-monkeys',
    fields: {
      year: { integerValue: '1972' },
      scan: { nullValue: null },
      appearances: { arrayValue: { values: [{ mapValue: { fields: { issue: { stringValue: '1' } } } }] } },
    },
  }
  assert.deepEqual(adFrom(document), { slug: 'sea-monkeys', year: 1972, scan: null, appearances: [{ issue: '1' }] })
})
