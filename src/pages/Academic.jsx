import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { achievements, education } from '../data/content.js'
import Page from '../components/Page.jsx'
import PageHero from '../components/PageHero.jsx'
import PageNav from '../components/PageNav.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import RevealText from '../components/RevealText.jsx'
import Icon from '../components/Icon.jsx'

export default function Academic() {
  const timeline = useRef(null)

  // The red line "draws" down the timeline as you scroll; dots light up when reached.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '.timeline__progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: timeline.current, start: 'top 65%', end: 'bottom 65%', scrub: true },
        },
      )
      gsap.utils.toArray('.timeline__item').forEach((item) => {
        gsap.to(item.querySelector('.timeline__dot'), {
          backgroundColor: '#ff5533',
          scale: 1.25,
          duration: 0.3,
          scrollTrigger: { trigger: item, start: 'top 65%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: timeline },
  )

  return (
    <Page className="academic">
      <PageHero
        index="02"
        label="Academic"
        title={
          <>
            My <em>academic</em> journey
          </>
        }
        intro="From secondary school to university — each stage shaped how I think, learn and build. Most recent first."
      />

      <section className="container">
        <div className="timeline" ref={timeline}>
          <div className="timeline__line" aria-hidden="true">
            <span className="timeline__progress" />
          </div>
          <ol className="timeline__list">
            {education.map((e) => (
              <li className="timeline__item" key={e.title}>
                <p className="timeline__period">{e.period}</p>
                <span className="timeline__dot" aria-hidden="true" />
                <article className="timeline__body" data-reveal>
                  <p className="timeline__level">{e.level}</p>
                  <h2 className="timeline__title">{e.title}</h2>
                  <p className="timeline__school">
                    {e.institution} · {e.location}
                  </p>
                  <p className="timeline__desc">{e.description}</p>
                  <div className="timeline__meta">
                    {e.result && <span className="pill pill--red">{e.result}</span>}
                    {e.tags.map((t) => (
                      <span className="pill" key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container page-section">
        <SectionLabel index="03">Achievements</SectionLabel>
        <RevealText scroll className="h2">
          Awards & <em>certificates</em>
        </RevealText>
        <CertificateGallery />
      </section>

      <PageNav />
    </Page>
  )
}

const certificates = achievements.filter(({ image, academic }) => image && !academic)
const awards = achievements.filter(({ academic }) => academic)

function CertificateGallery() {
  const [active, setActive] = useState(certificates[0])
  const [openCredential, setOpenCredential] = useState(null)
  const gallery = useRef(null)
  const certificateDialog = useRef(null)

  function openCertificate(certificate) {
    setActive(certificate)
    certificateDialog.current.showModal()
  }

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('.certificate-card', {
      opacity: 0,
      y: 18,
      stagger: { amount: 0.24, from: 'start' },
      duration: 0.28,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: gallery.current, start: 'top 90%', once: true },
    })
  }, { scope: gallery })

  return (
    <div className="certificate-exhibit" ref={gallery}>
      <ul className="certificate-grid" aria-label="Course certificates">
        {certificates.map((certificate) => (
          <li className="certificate-card" key={certificate.title}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openCertificate(certificate)}
            >
              <span className="certificate-card__image">
                <img src={certificate.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="certificate-card__caption">
                <strong>{certificate.title}</strong>
                <small>{certificate.text}</small>
              </span>
              <span className="certificate-card__arrow" aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={certificateDialog}
        className="certificate-dialog"
        aria-label={active.title + ' certificate'}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="certificate-dialog__content">
          <button type="button" className="certificate-dialog__close" aria-label="Close certificate" onClick={() => certificateDialog.current.close()} autoFocus>
            <Icon name="close" />
          </button>
          <img src={active.image} alt={active.title + ' certificate'} />
        </div>
      </dialog>
      <div className="certificate-awards" id="academic-credentials">
        <h3><Icon name="award" /> Academic credentials</h3>
        <ul>
          {awards.map((award, index) => {
            const expanded = openCredential === index
            const panelId = 'credential-panel-' + index

            return (
              <li key={award.title}>
                <button
                  type="button"
                  className="certificate-awards__toggle"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenCredential(expanded ? null : index)}
                >
                  <strong>{award.title}</strong>
                  <span>{award.year}</span>
                  <svg className="certificate-awards__chevron" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                    <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div id={panelId} className="certificate-awards__panel" aria-hidden={!expanded} inert={!expanded}>
                  <div className="certificate-awards__body">
                    <img
                      src={award.image}
                      alt={award.title + ' certificate'}
                      loading="lazy"
                      decoding="async"
                      width="1000"
                      height="1400"
                      onDoubleClick={() => openCertificate(award)}
                    />
                    <button type="button" className="certificate-awards__enlarge" aria-haspopup="dialog" onClick={() => openCertificate(award)}>
                      View full size <Icon name="arrow-up-right" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
