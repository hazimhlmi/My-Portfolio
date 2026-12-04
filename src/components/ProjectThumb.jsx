// Project thumbnail: supports side-by-side images, a single screenshot, or a device mockup fallback.
export default function ProjectThumb({ work }) {
  const [c1, c2] = work.colors

  if (work.images?.length) {
    return (
      <div className="thumb thumb--split" style={{ '--c1': c1, '--c2': c2 }}>
        {work.images.map((item, i) => {
          const src = typeof item === 'string' ? item : item.src
          const alt = typeof item === 'string' ? `${work.title} preview ${i + 1}` : item.caption || work.title
          const fit = item.fit || 'cover'
          const position = item.position || 'center'
          const bg = item.bg || 'transparent'
          return (
            <div key={i} className="thumb__pane" style={{ background: bg }}>
              <img
                src={src}
                alt={alt}
                className="thumb__img"
                style={{ objectFit: fit, objectPosition: position }}
                loading="lazy"
              />
            </div>
          )
        })}
      </div>
    )
  }

  if (work.image) {
    return (
      <div className="thumb thumb--image" style={{ '--c1': c1, '--c2': c2 }}>
        <img src={work.image} alt={`${work.title} preview`} className="thumb__img" loading="lazy" />
      </div>
    )
  }

  return (
    <div className="thumb" style={{ '--c1': c1, '--c2': c2 }}>
      <div className={`thumb__device thumb__device--${work.device}`}>
        <div className="thumb__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="thumb__screen">
          <span />
          <span />
          <span />
          <div className="thumb__blocks">
            <b />
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
    </div>
  )
}
