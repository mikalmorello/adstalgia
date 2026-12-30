import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAds, ensureAd, getAd, isMissing } from '../lib/ads.js'
import Picture from '../components/Picture.jsx'
import Drawing, { isDrawing } from '../components/Drawing.jsx'

export default function Ad() {
  const { slug } = useParams()
  useAds()
  useEffect(() => {
    ensureAd(slug)
  }, [slug])
  const ad = getAd(slug)
  if (!ad && !isMissing(slug)) return <p>Loading…</p>
  return <AdView key={slug} ad={ad} />
}

function AdView({ ad }) {
  const [original, setOriginal] = useState(false)
  if (!ad) return <p>That ad isn’t here. <Link to="/">See the ads</Link>.</p>
  return (
    <article className="ad">
      <h1>{ad.title}</h1>
      <div className="art">
      {!original && isDrawing(ad.art)
        ? <Drawing src={ad.art} label={ad.title} />
        : <Picture src={original ? ad.scan : ad.art ?? ad.scan} label={original ? `${ad.title}, original scan` : ad.title} />}
      {ad.art && <button aria-pressed={original} onClick={() => setOriginal(!original)}>Original scan</button>}
      </div>
      <div className="facts">
      <h2>Details</h2>
      <dl>
        <dt>Type</dt><dd>{ad.productType}</dd>
        <dt>Advertiser</dt><dd>{ad.advertiser || 'Unknown'}</dd>
        <dt>Price asked</dt><dd>{ad.price || 'Unknown'}</dd>
      </dl>
      <h2>Where it ran</h2>
      <ul>
        {ad.appearances?.map((a) => (
          <li key={`${a.comic}-${a.issue}`}>{a.comic} #{a.issue}, {a.date}{a.page !== '?' && `, page ${a.page}`}</li>
        ))}
      </ul>
      {ad.whatArrived && (<><h2>What you actually got</h2><p>{ad.whatArrived.text}</p></>)}
      {ad.buyUrl && <p><a href={ad.buyUrl} rel="noreferrer">Still sold today</a></p>}
      </div>
    </article>
  )
}
