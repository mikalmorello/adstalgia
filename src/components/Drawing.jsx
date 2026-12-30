import { useEffect, useState } from 'react'

// A redrawn ad, placed in the page rather than shown as a picture, so its words can be read,
// selected and copied. Only the site's own files under art/ are ever placed this way.
export const isDrawing = (src) => /^art\/[a-z0-9-]+\.svg$/.test(src ?? '')

export default function Drawing({ src, label }) {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    let wanted = true
    fetch(`${import.meta.env.BASE_URL}${src}`)
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => wanted && setSvg(text.startsWith('<svg') ? text : ''))
    return () => { wanted = false }
  }, [src])
  return <div className="drawing" role="group" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
}
