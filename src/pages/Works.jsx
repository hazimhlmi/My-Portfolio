import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, Flip, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { workCategories, works } from '../data/content.js'
import Page from '../components/Page.jsx'
import PageHero from '../components/PageHero.jsx'
import PageNav from '../components/PageNav.jsx'
import ProjectThumb from '../components/ProjectThumb.jsx'
import ProjectModal from '../components/ProjectModal.jsx'

export default function Works() {
  const location = useLocation()
  const grid = useRef(null)
  const flipState = useRef(null)
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  // Opened from the Home page reel → show that project's details straight away.
  useEffect(() => {
    const id = location.state?.open
    if (id) setActive(works.find((w) => w.id === id) ?? null)
  }, [location.state])

  const close = useCallback(() => setActive(null), [])

  const changeFilter = (c) => {
    if (c === filter) return
    flipState.current = Flip.getState(grid.current.querySelectorAll('.work-card'))
    setFilter(c)
  }

  // Animate cards smoothly into their new positions after filtering.
  useLayoutEffect(() => {
    if (!flipState.current) return
    const state = flipState.current
    flipState.current = null
    if (prefersReducedMotion()) return
    Flip.from(state, {
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.03,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.4 }),
    })
  }, [filter])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.work-card', { y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.5 })
    },
    { scope: grid },
  )

  const visible = works.filter((w) => filter === 'All' || w.category === filter)
  const count = (c) => (c === 'All' ? works.length : works.filter((w) => w.category === c).length)

  return (
    <Page className="works">
      <PageHero
        index="03"
        label="Works"
        title={
          <>
            Selected <em>works</em>
          </>
        }
        intro="Coursework, competition and freelance projects. Filter by type and click any project to see the details and demo video."
      />

      <section className="container">
        <div className="works-toolbar" data-reveal>
          <div className="filters" role="group" aria-label="Filter projects by category">
            {workCategories.map((c) => (
              <button key={c} type="button" className="filter" aria-pressed={filter === c} onClick={() => changeFilter(c)}>
                {c} <small>{count(c)}</small>
              </button>
            ))}
          </div>
          <p className="works-count" aria-live="polite">
            Showing {visible.length} of {works.length} projects
          </p>
        </div>

        <div className="works-grid" ref={grid}>
          {works.map((w, i) => {
            const hidden = filter !== 'All' && w.category !== filter
            return (
              <button
                key={w.id}
                type="button"
                className={`work-card ${hidden ? 'is-hidden' : ''}`}
                onClick={() => setActive(w)}
                data-cursor="View"
                aria-haspopup="dialog"
                tabIndex={hidden ? -1 : 0}
              >
                <ProjectThumb work={w} />
                <div className="work-card__meta">
                  <div>
                    <span className="work-card__num">0{i + 1}</span>
                    <h2 className="work-card__title">{w.title}</h2>
                    <div className="work-card__tools">
                      {w.tools.map((t) => (
                        <span className="pill" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="work-card__side">
                    {w.category}
                    <br />
                    {w.year}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <PageNav />
      <ProjectModal work={active} onClose={close} />
    </Page>
  )
}
