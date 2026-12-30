export const decadeOf = (ad) => `${Math.floor(ad.year / 10) * 10}s`

export function filterAds(ads, { search = '', type = '', decade = '' } = {}) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  return ads.filter((ad) => {
    const haystack = [ad.title, ad.productType, ad.advertiser, ad.text].join(' ').toLowerCase()
    return (
      (!type || ad.productType === type) &&
      (!decade || decadeOf(ad) === decade) &&
      words.every((w) => haystack.includes(w))
    )
  })
}
