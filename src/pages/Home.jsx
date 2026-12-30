// The home page layout is still open. This is a plain list so the rest can be used.
import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAds, listAds, loadMore, hasMore, isFallback, productTypes, decades } from '../lib/ads.js'
import { filterAds } from '../lib/filter.js'
import Picture from '../components/Picture.jsx'

export default function Home() {
  const [params, setParams] = useSearchParams()
  useAds()
  const navigate = useNavigate()
  useEffect(() => {
    if (!listAds().length) loadMore()
  }, [])
  const query = { search: params.get('q') ?? '', type: params.get('type') ?? '', decade: params.get('decade') ?? '' }
  const loaded = listAds()
  const ads = filterAds(loaded, query)
  const set = (key) => (e) => {
    const next = new URLSearchParams(params)
    e.target.value ? next.set(key, e.target.value) : next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  return (
    <>
      <h1 className="sr-only">Comic book ads</h1>
      <div className="filters">
        <label>Search <input type="search" value={query.search} onChange={set('q')} /></label>
        <label>Type
          <select value={query.type} onChange={set('type')}>
            <option value="">All</option>
            {productTypes().map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Decade
          <select value={query.decade} onChange={set('decade')}>
            <option value="">All</option>
            {decades().map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <button className="surprise" disabled={!loaded.length} onClick={() => navigate(`/ads/${loaded[Math.floor(Math.random() * loaded.length)].slug}`)}>Surprise me</button>
      </div>
      {isFallback() && <p className="notice">The ad database didn’t answer, so these are sample ads.</p>}
      {!loaded.length ? <p>Loading ads…</p> : ads.length === 0 ? <p>No ads match. Try fewer words or a different filter.</p> : (
        <ul className="ads">
          {ads.map((ad) => (
            <li key={ad.slug}>
              <Link to={`/ads/${ad.slug}`}>
                <Picture src={ad.thumb ?? ad.art ?? ad.scan} label={ad.title} />
                <span className="title">{ad.title}</span>
                <span className="meta">{ad.productType}, {ad.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {loaded.length > 0 && hasMore() && <button onClick={loadMore}>Load more</button>}
      <footer>
        Have an ad that’s not listed? <Link to="/contact">Send it in</Link>.
      </footer>
    </>
  )
}
