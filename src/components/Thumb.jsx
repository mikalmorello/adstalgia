import shapes from '../data/thumbs.json'
import Picture from './Picture.jsx'

// An ad's picture on the home page: small files made by scripts/thumbs.js, in the size the screen needs.
// Knowing the shape up front holds its place, so pictures far down the page can wait until they are near.
export default function Thumb({ ad }) {
  const shape = shapes[ad.slug]
  const src = ad.thumb ?? ad.art ?? ad.scan
  if (!shape || !ad.thumb) return <Picture src={src} label={ad.title} />
  const [width, height] = shape
  const file = (size) => `${import.meta.env.BASE_URL}art/${ad.slug}-${size}.avif ${size}w`
  return (
    <picture>
      <source type="image/avif" srcSet={`${file(480)}, ${file(800)}`} sizes="(max-width: 36rem) 94vw, 25rem" />
      <img src={`${import.meta.env.BASE_URL}${ad.thumb}`} width={width} height={height} alt={ad.title} loading="lazy" />
    </picture>
  )
}
