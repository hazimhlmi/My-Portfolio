import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { useApp } from '../lib/app-context.js'
import { navLinks, profile, tags, works } from '../data/content.js'
import Page from '../components/Page.jsx'
import RevealText from '../components/RevealText.jsx'
import ScrollWords from '../components/ScrollWords.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import Button from '../components/Button.jsx'
import Counter from '../components/Counter.jsx'
import TagRibbon from '../components/TagRibbon.jsx'
import ProjectThumb from '../components/ProjectThumb.jsx'
import Icon from '../components/Icon.jsx'
import heroPortrait from '../assets/hero-cutout.png'

export default function Home() {
  return (
    <Page className="home">
      <Hero />

      <section className="statement container">
        <SectionLabel index="01">Introduction</SectionLabel>
        <ScrollWords className="statement__text">
          From idea to interface. I design and build clean, useful digital products — guided by research, structured
          thinking and <em>intentional</em> design.
        </ScrollWords>
      </section>

      <section className="home-about container">
        <div className="home-about__grid">
          <div>
            <SectionLabel index="02">About</SectionLabel>
            <RevealText scroll className="h2">
              A student who <em>cares</em> about the people using it.
            </RevealText>
          </div>
          <div>
            <p className="body-lg" data-reveal>{profile.shortBio}</p>
            <div className="stats" data-reveal>
              {profile.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <strong><Counter value={s.value} suffix={s.suffix} /></strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div data-reveal>
              <Button to="/about" variant="outline">More about me</Button>
            </div>
          </div>
        </div>
      </section>

      <TagRibbon tags={tags} />

      <WorkReel />

      <section className="explore container">
        <SectionLabel index="04">Explore</SectionLabel>
        <RevealText scroll className="h2">
          Find what you’re <em>looking for</em>
        </RevealText>
        <div className="explore__grid">
          {navLinks.slice(1).map((l, i) => (
            <Link key={l.to} to={l.to} className="explore__card" data-reveal>
              <span className="explore__num">0{i + 2}</span>
              <Icon name="arrow-up-right" />
              <h3>{l.label}</h3>
              <p>{l.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Page>
  )
}

function Hero() {
  const ref = useRef(null)
  const { ready } = useApp()

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      gsap
        .timeline({ delay: 0.1 })
        .from('.hero__portrait', { yPercent: 5, scale: 1.07, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, 0)
        .from('.hero__fade', { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: 'power3.out' }, 0.5)

      // Parallax: portrait drifts slower than the page while scrolling away.
      gsap.to('.hero__portrait-inner', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section
      className="hero"
      ref={ref}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || prefersReducedMotion()) return
        const hero = event.currentTarget
        const { left, width } = hero.getBoundingClientRect()
        const progress = gsap.utils.clamp(0, 1, (event.clientX - left) / width)
        if (!hero.hasAttribute('data-light-active')) {
          hero.style.setProperty('--hero-light-x', '0%')
          hero.setAttribute('data-light-active', '')
        }
        hero.style.setProperty('--hero-light-x', (progress * 124 - 12) + '%')
      }}
      onPointerLeave={(event) => event.currentTarget.removeAttribute('data-light-active')}
      onPointerCancel={(event) => event.currentTarget.removeAttribute('data-light-active')}
    >
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__eyebrow hero__fade">
            <span className="dot" /> {profile.role} · UTeM
          </p>
          <RevealText as="h1" className="hero__title" delay={0.15}>
            Building <em>digital</em>
            <br />
            experiences that
            <br />
            feel right.
          </RevealText>
          <p className="hero__lead hero__fade">{profile.heroLead}</p>
          <div className="hero__actions hero__fade">
            <Button to="/works" variant="light">View my work</Button>
            <Button to="/contact" variant="ghost" icon={null}>Get in touch</Button>
          </div>
        </div>
        <div className="hero__portrait">
          <div className="hero__portrait-inner">
            <img src={heroPortrait} alt={profile.name} className="hero__photo" />
            <img src={heroPortrait} alt="" aria-hidden="true" className="hero__photo hero__photo--light" />
          </div>
        </div>
      </div>
      <div className="hero__scroll hero__fade" aria-hidden="true">
        Scroll <span />
      </div>
    </section>
  )
}

function WorkReel() {
  const section = useRef(null)
  const track = useRef(null)

  // Horizontal scroll: the section pins while vertical scroll moves the cards sideways.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <section className="reel" ref={section}>
      <div className="reel__track" ref={track}>
        <div className="reel__intro">
          <SectionLabel index="03">Selected work</SectionLabel>
          <h2 className="h2">
            My <em>work</em>
          </h2>
          <p className="body-lg">A few projects from coursework, competitions and freelance. Scroll to browse.</p>
          <Button to="/works" variant="outline">All projects</Button>
        </div>
        {works.slice(0, 4).map((w, i) => (
          <Link key={w.id} to="/works" state={{ open: w.id }} className="reel__card" data-cursor="View">
            <ProjectThumb work={w} />
            <div className="reel__meta">
              <span className="reel__num">0{i + 1}</span>
              <div>
                <h3>{w.title}</h3>
                <p>
                  {w.category} · {w.year}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
