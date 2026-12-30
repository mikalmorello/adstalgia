// The home page layout is still open. This is a plain list so the rest can be used.
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { listAds, productTypes, decades, PAGE } from '../lib/ads.js'
import Picture from '../components/Picture.jsx'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const [shown, setShown] = useState(PAGE)
  const query = { search: params.get('q') ?? '', type: params.get('type') ?? '', decade: params.get('decade') ?? '' }
  const ads = listAds(query)
  const set = (key) => (e) => {
    const next = new URLSearchParams(params)
    e.target.value ? next.set(key, e.target.value) : next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
    setShown(PAGE)
  }
  return (
    <>
      <h1>Comic book ads</h1>
      <div className="filters">
        <label>Search <input type="search" value={query.search} onChange={set('q')} /></label>
        <label>Type
          <select value={query.type} onChange={set('type')}>
            <option value="">All</option>
            {productTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Decade
          <select value={query.decade} onChange={set('decade')}>
            <option value="">All</option>
            {decades.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
      </div>
      {ads.length === 0 ? <p>No ads match. Try fewer words or a different filter.</p> : (
        <ul className="ads">
          {ads.slice(0, shown).map((ad) => (
            <li key={ad.slug}>
              <Link to={`/ads/${ad.slug}`}>
                <Picture src={ad.art ?? ad.scan} label={ad.title} />
                <span>{ad.productType}, {ad.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {ads.length > shown && <button onClick={() => setShown(shown + PAGE)}>Load more</button>}
    </>
  )
}
