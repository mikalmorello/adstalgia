export default function Picture({ src, label }) {
  return src
    ? <img src={src.startsWith('https://') ? src : `${import.meta.env.BASE_URL}${src}`} alt={label} loading="lazy" />
    : <div className="blank" role="img" aria-label={label}>{label}</div>
}
