import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLenis } from 'lenis/react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import VideoPlayer from './VideoPlayer.jsx'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

export default function ProjectModal({ work, onClose }) {
  const ref = useRef(null)
  const closeBtn = useRef(null)
  const lenis = useLenis()

  useEffect(() => {
    if (!work) return
    lenis?.stop()
    const lastFocus = document.activeElement
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', onKey)
      lastFocus?.focus?.()
    }
  }, [work, lenis, onClose])

  useGSAP(
    () => {
      if (!work || prefersReducedMotion()) return
      gsap.from('.modal__backdrop', { autoAlpha: 0, duration: 0.4 })
      gsap.from('.modal__panel', { y: 80, autoAlpha: 0, duration: 0.7, ease: 'expo.out' })
    },
    { scope: ref, dependencies: [work] },
  )

  if (!work) return null

  return createPortal(
    <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel" data-lenis-prevent>
        <button type="button" ref={closeBtn} className="modal__close" onClick={onClose} aria-label="Close project details">
          <Icon name="close" />
        </button>

        <div className="modal__meta">
          <span className="pill pill--red">{work.category}</span>
          <span className="pill">{work.year}</span>
        </div>
        <h2 id="modal-title" className="modal__title">{work.title}</h2>
        <p className="modal__summary">{work.summary}</p>

        {work.video && <VideoPlayer src={work.video} poster={work.image} title={`${work.title} demo`} />}

        {!work.video && work.image && (
          <div className="modal__shot-frame">
            <img src={work.image} alt={`${work.title} preview`} />
          </div>
        )}

        {work.images?.length > 1 && (
          <div className="modal__gallery">
            {work.images.map((item, i) => (
              <figure key={i} className="modal__shot">
                <div className="modal__shot-frame" style={{ background: item.bg || 'var(--bg)' }}>
                  <img
                    src={item.src}
                    alt={item.caption || `${work.title} screenshot ${i + 1}`}
                    style={{ objectFit: item.fit === 'contain' ? 'contain' : 'cover' }}
                  />
                </div>
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        <div className="modal__grid">
          <div>
            <h3>Overview</h3>
            <p>{work.description}</p>
            <h3 className="modal__subhead">Highlights</h3>
            <ul className="modal__highlights">
              {work.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <aside className="modal__facts">
            <dl>
              <div>
                <dt>Role</dt>
                <dd>{work.role}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{work.duration}</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd className="modal__tools">
                  {work.tools.map((t) => (
                    <span key={t} className="pill">{t}</span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="modal__actions">
              <Button href="#" icon="external" onClick={(e) => e.preventDefault()}>Live demo</Button>
              <Button href="#" variant="outline" icon="github" onClick={(e) => e.preventDefault()}>Source</Button>
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  )
}
