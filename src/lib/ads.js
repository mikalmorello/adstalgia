// Every read of ad data goes through this module, so Firestore can replace the file
// without touching the pages. The file holds placeholders only.
import ads from '../data/ads.json'
import { filterAds, decadeOf } from './filter.js'

export const PAGE = 24
export const listAds = (query) => filterAds(ads, query)
export const getAd = (slug) => ads.find((a) => a.slug === slug)
export const productTypes = [...new Set(ads.map((a) => a.productType))].sort()
export const decades = [...new Set(ads.map(decadeOf))].sort()
