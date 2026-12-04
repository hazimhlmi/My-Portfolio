import { GiFishingPole, GiShuttlecock } from 'react-icons/gi'
import { MdHandyman, MdBadge, MdRoomService, MdDirectionsRun, MdHiking, MdKayaking, MdSportsSoccer, MdSportsTennis, MdPool, MdTerrain, MdWater } from 'react-icons/md'
import { useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { profile } from '../data/content.js'
import { useToast } from '../lib/toast.jsx'
import Page from '../components/Page.jsx'
import PageHero from '../components/PageHero.jsx'
import PageNav from '../components/PageNav.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import RevealText from '../components/RevealText.jsx'
import Button from '../components/Button.jsx'
import Counter from '../components/Counter.jsx'
import sukmaTeam from '../assets/sukma-2022-hd.png'
import portrait from '../assets/about-graduation.jpeg'

const experienceIcons = { furniture: MdHandyman, admin: MdBadge, hospitality: MdRoomService }

const hobbyIcons = { sports: MdSportsTennis, trails: MdTerrain, water: MdWater }
const activityIcons = {
  Badminton: GiShuttlecock,
  Tennis: MdSportsTennis,
  Football: MdSportsSoccer,
  Jogging: MdDirectionsRun,
  Hiking: MdHiking,
  Kayaking: MdKayaking,
  Fishing: GiFishingPole,
  Swimming: MdPool,
}

export default function About() {
  const toast = useToast()
  const story = useRef(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return

    const path = story.current.querySelector('.about-story__progress')
    const marker = story.current.querySelector('.about-story__marker')
    const number = marker.querySelector('.about-story__number')
    const length = path.getTotalLength()
    const trace = { progress: 0 }
    const chapterStep = 0.55
    const chapters = gsap.utils.toArray('.about-story__entries li')
    const sequence = gsap.timeline({
      scrollTrigger: {
        trigger: story.current,
        start: 'top 86%',
        end: 'bottom 72%',
        scrub: 0.35,
      },
    })

    function draw() {
      const { progress } = trace
      const point = path.getPointAtLength(progress * length)
      const chapter = Math.min(chapters.length, Math.floor(sequence.time() / chapterStep) + 1)
      path.style.strokeDashoffset = String(1 - progress)
      marker.style.left = (point.x / 60) * 100 + '%'
      marker.style.top = (point.y / 300) * 100 + '%'
      number.textContent = String(chapter)
    }

    chapters.forEach((chapter, index) => {
      sequence.fromTo(chapter.querySelectorAll('[data-chapter-part]'), {
        opacity: 0,
        y: 12,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.24,
        stagger: 0.045,
        ease: 'power3.out',
      }, index * chapterStep)
    })

    sequence.to(trace, { progress: 1, duration: sequence.duration(), ease: 'none', onUpdate: draw }, 0)
    draw()
    gsap.set(marker, { opacity: 1 })

    return () => {
      number.textContent = '1'
      path.style.removeProperty('stroke-dashoffset')
      marker.style.removeProperty('left')
      marker.style.removeProperty('top')
    }
  }, { scope: story })

  return (
    <Page className="about">
      <PageHero
        index="01"
        label="About"
        title={
          <>
            Hello, I’m <em>{profile.firstName}</em>.
          </>
        }
        intro={profile.intro}
      />

      <section className="container about-grid">
        <div className="about-portrait" data-reveal>
          <img src={portrait} alt={profile.name} className="about-portrait__img" />
          <span className="about-portrait__tag">{profile.name} · UTeM</span>
        </div>

        <div className="about-info">
          <h2 className="h3" data-reveal>Personal details</h2>
          <dl className="details" data-reveal>
            {profile.details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="about-actions" data-reveal>
            {profile.cv ? (
              <Button href={profile.cv} icon="download" download>Download CV</Button>
            ) : (
              <Button icon="download" onClick={() => toast('CV will be available soon')}>Download CV</Button>
            )}
            <Button to="/contact" variant="outline">Contact me</Button>
          </div>
        </div>
      </section>

      <section className="container page-section">
        <div className="stats stats--lg" data-reveal>
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container page-section about-story">
        <SectionLabel index="02">My path</SectionLabel>
        <RevealText scroll className="h2">
          My path into <em>technology</em>
        </RevealText>
        <div className="about-story__chapters" ref={story}>
          <div className="about-story__rail" aria-hidden="true">
            <svg viewBox="0 0 60 300" preserveAspectRatio="none">
              <path className="about-story__road" d="M12 0 C14 22 49 34 49 68 C49 108 16 124 16 163 C16 204 42 222 42 258 C42 278 34 292 30 300" />
              <path className="about-story__progress" pathLength="1" d="M12 0 C14 22 49 34 49 68 C49 108 16 124 16 163 C16 204 42 222 42 258 C42 278 34 292 30 300" />
            </svg>
            <span className="about-story__marker"><span className="about-story__number">1</span></span>
          </div>
          <ol className="about-story__entries">
            {profile.story.map((entry) => (
              <li key={entry.title}>
                <div>
                  <h3 data-chapter-part><span className="about-story__bullet" aria-hidden="true" />{entry.title}</h3>
                  <p data-chapter-part>{entry.text}</p>
                  {entry.recognition && (
                    <aside className="about-story__recognition" data-chapter-part>
                      <strong>{entry.recognition.title} · {entry.recognition.detail}</strong>
                      <Link to="/academic#academic-credentials">View certificates <span aria-hidden="true">↗</span></Link>
                    </aside>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container page-section">
        <SectionLabel index="03">Work experience</SectionLabel>
        <RevealText as="h2" scroll className="h2">
          My <em>work experience</em>
        </RevealText>
        <ul className="experience-grid">
          {profile.experience.map(({ id, title, type, description }) => {
            const RoleIcon = experienceIcons[id]

            return (
              <li className="experience-card" key={id} data-reveal>
                <div className="experience-card__top">
                  <span className="experience-card__icon" aria-hidden="true"><RoleIcon /></span>
                  {type && <span className="experience-card__type">{type}</span>}
                </div>
                <h3>{title}</h3>
                {description && <p>{description}</p>}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="container page-section about-sports">
        <SectionLabel index="04">Outside tech</SectionLabel>
        <RevealText as="h2" scroll className="h2">
          On the court and <em>on the water</em>
        </RevealText>
        <div className="about-sports__layout">
          <article className="about-sports__feature" data-reveal>
            <h3>SUKMA · Dragon boat</h3>
            <p>{profile.sports.highlight}</p>
            <figure className="about-sports__photo">
              <img src={sukmaTeam} width="2160" height="1620" alt="SUKMA 2022 dragon boat team posing with their medals" loading="lazy" decoding="async" />
              <figcaption>SUKMA 2022 · Dragon boat team</figcaption>
            </figure>
            <ul aria-label="Men’s dragon boat events">
              {profile.sports.events.map((event) => (
                <li key={event}>
                  <BronzeMedal />
                  <strong>{event}</strong>
                  <span>3rd place</span>
                </li>
              ))}
            </ul>
          </article>
          <div className="about-sports__hobbies">
            <h3 data-reveal>What I do for fun</h3>
            <p data-reveal>I enjoy these activities recreationally, often with friends.</p>
            <ul className="hobby-groups">
              {profile.sports.hobbies.map(({ id, title, activities }) => {
                const HobbyIcon = hobbyIcons[id]
                return (
                  <li className="hobby-group" key={id} data-reveal>
                    <span className="hobby-group__icon" aria-hidden="true"><HobbyIcon /></span>
                    <div>
                      <h4>{title}</h4>
                      <ul className="hobby-group__activities">
                        {activities.map((activity) => {
                          const ActivityIcon = activityIcons[activity]
                          return (
                            <li key={activity}>
                              {ActivityIcon && <ActivityIcon aria-hidden="true" />}
                              {activity}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="container page-section values">
        <SectionLabel index="05">What I believe</SectionLabel>
        <RevealText scroll className="h2">
          Principles I <em>design</em> by
        </RevealText>
        <div className="values__grid">
          {profile.values.map((v, i) => (
            <article className="value-card" key={v.title} data-reveal>
              <span className="value-card__num">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <PageNav />
    </Page>
  )
}

function BronzeMedal() {
  const medal = useRef(null)
  const gradientId = useId()
  const face = useRef(null)
  const drag = useRef(null)
  const { contextSafe } = useGSAP({ scope: medal })

  const ribbon = useRef(null)
  const coin = useRef(null)
  const stretch = useRef({ amount: 0 })

  function drawStretch() {
    const amount = stretch.current.amount
    ribbon.current.setAttribute('transform', 'translate(0 5) scale(1 ' + (1 + amount / 39) + ') translate(0 -5)')
    coin.current.setAttribute('transform', 'translate(0 ' + amount + ')')
  }

  function startDrag(event) {
    if (event.button !== 0 || drag.current || prefersReducedMotion()) return
    gsap.killTweensOf([face.current, stretch.current])
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      unitsPerPixel: 80 / event.currentTarget.offsetWidth,
      stretch: stretch.current.amount,
      angle: -Number(gsap.getProperty(face.current, 'rotation')),
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    const session = drag.current
    if (session?.id !== event.pointerId) return
    const pull = (event.clientY - session.y) * session.unitsPerPixel
    stretch.current.amount = gsap.utils.clamp(0, 58, session.stretch + pull * .65)
    drawStretch()
    const angle = gsap.utils.clamp(-38, 38, session.angle + (event.clientX - session.x) * .65)
    gsap.set(face.current, { rotation: -angle, rotationY: angle * .55 })
  }

  const releaseDrag = contextSafe((event) => {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    const settle = { duration: 1.05, ease: 'elastic.out(1, 0.45)', overwrite: true }
    gsap.to(face.current, { ...settle, rotation: 0, rotationY: 0 })
    gsap.to(stretch.current, { ...settle, amount: 0, onUpdate: drawStretch })
  })

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.fromTo(medal.current, { rotation: -14, y: -8, opacity: 0 }, {
      rotation: 0,
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'back.out(1.4)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: medal.current, start: 'top 88%', once: true },
    })
  }, { scope: medal })

  return (
    <span
      ref={medal}
      className="about-sports__medal"
      aria-hidden="true"
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={releaseDrag}
      onPointerCancel={releaseDrag}
      onLostPointerCapture={releaseDrag}
    >
      <svg ref={face} className="about-sports__medal-face" viewBox="0 0 80 100" width="80" height="100" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x2="1" y2="1">
            <stop stopColor="#f6cb9b" />
            <stop offset=".47" stopColor="#bd764d" />
            <stop offset="1" stopColor="#803e29" />
          </linearGradient>
        </defs>
        <g ref={ribbon}>
          <path d="M18 5h17l15 38-14 7z" fill="#92302a" />
          <path d="M45 5h17L46 49l-14-6z" fill="#cf5143" />
        </g>
        <g ref={coin}>
          <circle cx="40" cy="68" r="28" fill="#60301f" />
          <circle cx="40" cy="65" r="27" fill={'url(#' + gradientId + ')'} stroke="#e4a67d" strokeWidth="2" />
          <circle cx="40" cy="65" r="21" fill="none" stroke="#783d2b" strokeWidth="1.5" />
          <path className="about-sports__shine" d="M23 57a19 19 0 0 1 13-11" fill="none" stroke="#fff0d4" strokeWidth="2" strokeLinecap="round" />
          <text x="40" y="74" textAnchor="middle" fontSize="25" fontWeight="700" fill="#51271c">3</text>
        </g>
      </svg>
    </span>
  )
}
