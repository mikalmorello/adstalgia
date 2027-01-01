// The only place ads are read. They come from the database, with the built-in
// placeholders as the fallback.
import { useSyncExternalStore } from 'react'
import builtIn from '../data/ads.json'
import { decadeOf } from './filter.js'
import { adFrom } from './firestore.js'

// Public by design: visitors may only read published ads (see firestore.rules).
export const DOCUMENTS = 'projects/adstalgia/databases/(default)/documents'
export const DATABASE = `https://firestore.googleapis.com/v1/${DOCUMENTS}`
// How many ads are asked for at a time. The rules refuse more than this.
export const PAGE = 24
// Longest a visitor waits on the database before getting the built-in ads.
const PATIENCE_MS = 2500

let list = []
const known = new Map()
const missing = new Set()
let done = false
let fallback = false

let version = 0
const listeners = new Set()
function changed() {
  version += 1
  listeners.forEach((notify) => notify())
}
const subscribe = (notify) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}
// Redraws the caller whenever more ads arrive.
export const useAds = () => useSyncExternalStore(subscribe, () => version)

function add(ads) {
  ads.forEach((ad) => known.set(ad.slug, ad))
  list = [...list, ...ads]
}

async function nextPage() {
  const structuredQuery = {
    limit: PAGE,
    from: [{ collectionId: 'ads' }],
    where: {
      fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } },
    },
    orderBy: [{ field: { fieldPath: '__name__' } }],
  }
  if (list.length) {
    structuredQuery.startAt = { values: [{ referenceValue: `${DOCUMENTS}/ads/${list.at(-1).slug}` }], before: false }
  }
  const response = await fetch(`${DATABASE}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery }),
    signal: AbortSignal.timeout(PATIENCE_MS),
  })
  if (!response.ok) throw new Error(`Database answered ${response.status}`)
  return (await response.json()).filter((row) => row.document).map((row) => adFrom(row.document))
}

let loading = null

// The next page of ads. One request at a time, however many ask.
export function loadMore() {
  if (done) return Promise.resolve()
  loading ??= nextPage()
    .then((ads) => {
      if (!list.length && !ads.length) throw new Error('Database returned no ads')
      add(ads)
      done = ads.length < PAGE
    })
    .catch((error) => {
      console.warn('Could not load ads from the database.', error)
      // With nothing loaded yet, show the placeholders. Otherwise keep what arrived.
      if (!list.length) {
        add(builtIn)
        fallback = true
        done = true
      }
    })
    .finally(() => {
      loading = null
      changed()
    })
  return loading
}

async function fetchOne(slug) {
  try {
    const response = await fetch(`${DATABASE}/ads/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(PATIENCE_MS),
    })
    if (!response.ok) throw new Error(`Database answered ${response.status}`)
    known.set(slug, adFrom(await response.json()))
  } catch (error) {
    // Refused means not published or not there.
    console.warn('Could not load that ad.', error)
    missing.add(slug)
  }
  changed()
}

// Reads one ad the list has not reached, as when someone opens a direct link.
export async function ensureAd(slug) {
  if (!list.length) await loadMore()
  if (known.has(slug) || missing.has(slug)) return
  if (fallback) {
    missing.add(slug)
    changed()
  } else await fetchOne(slug)
}

export const listAds = () => list
export const getAd = (slug) => known.get(slug)
export const isMissing = (slug) => missing.has(slug)
export const hasMore = () => !done
export const isFallback = () => fallback
export const productTypes = () => [...new Set(list.map((a) => a.productType))].sort()
export const decades = () => [...new Set(list.map(decadeOf))].sort()
