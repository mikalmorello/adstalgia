import { test } from 'node:test'
import assert from 'node:assert/strict'
import { filterAds } from '../src/lib/filter.js'

const ads = [
  { title: 'A', productType: 'Gadgets', advertiser: 'x', text: 'See through walls', year: 1968 },
  { title: 'B', productType: 'Live creatures', advertiser: 'y', text: 'Just add water', year: 1972 },
]
const titles = (q) => filterAds(ads, q).map((a) => a.title)

test('no query returns everything', () => assert.deepEqual(titles(), ['A', 'B']))
test('search matches the ad words, ignoring case', () => assert.deepEqual(titles({ search: 'ADD water' }), ['B']))
test('type and decade combine', () => {
  assert.deepEqual(titles({ type: 'Gadgets', decade: '1960s' }), ['A'])
  assert.deepEqual(titles({ type: 'Gadgets', decade: '1970s' }), [])
})
