import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { qualities, skillGroups, tags, testimonials } from '../data/content.js'
import Page from '../components/Page.jsx'
import PageHero from '../components/PageHero.jsx'
import PageNav from '../components/PageNav.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import RevealText from '../components/RevealText.jsx'
import TagRibbon from '../components/TagRibbon.jsx'
import Icon from '../components/Icon.jsx'
import SkillIcon from '../components/SkillIcon.jsx'

// Words are more meaningful to recruiters than raw percentages.
const levelLabel = (n) => (n == null ? 'Used in projects' : n >= 85 ? 'Advanced' : n >= 65 ? 'Proficient' : 'Intermediate')

const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const showTestimonials = false

export default function Skills() {
  const skillsRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray('.skill-group').forEach((group) => {
        gsap.from(group.querySelectorAll('.skill__bar span'), {
          scaleX: 0,
          duration: 1.4,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: 'top 80%', once: true },
        })
      })
    },
    { scope: skillsRef },
  )

  return (
    <Page className="skills">
      <PageHero
        index="04"
        label="Skills"
        title={
          <>
            Skills & <em>qualities</em>
          </>
        }
        intro="The tools I work with and the personal qualities I bring to a team."
      />

      <section className="container" ref={skillsRef}>
        <SectionLabel index="01">Technical skills</SectionLabel>
        <div className="skill-groups">
          {skillGroups.map((g) => (
            <div className="skill-group" key={g.title} data-reveal>
              <h2 className="skill-group__title">
                <Icon name={g.icon} /> {g.title}
              </h2>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name} className="skill">
                    <div className="skill__head">
                      <span className="skill__name">
                        <SkillIcon name={s.icon} />
                        {s.name}
                      </span>
                      <span className="skill__level">{levelLabel(s.level)}</span>
                    </div>
                    {s.level != null && <div
                      className="skill__bar"
                      role="meter"
                      aria-label={`${s.name} skill level`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={s.level}
                    >
                      <span style={{ '--level': s.level / 100 }} />
                    </div>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <TagRibbon tags={tags} />

      <section className="container">
        <SectionLabel index="02">Personal qualities</SectionLabel>
        <RevealText scroll className="h2">
          What I bring to the <em>team</em>
        </RevealText>
        <div className="qualities__grid">
          {qualities.map((q) => (
            <article className="quality" key={q.title} onPointerMove={spotlight} data-reveal>
              <span className="quality__icon">
                <Icon name={q.icon} />
              </span>
              <h3>{q.title}</h3>
              <p>{q.text}</p>
            </article>
          ))}
        </div>
      </section>

      {showTestimonials && (
        <section className="container page-section testimonials">
          <SectionLabel index="03">Testimonials</SectionLabel>
          <RevealText scroll className="h2">
            Kind <em>words</em>
          </RevealText>
          <div className="testimonials__grid">
            {testimonials.map((t) => (
              <figure className="testimonial" key={t.name} data-reveal>
                <span className="testimonial__mark" aria-hidden="true">“</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="testimonial__avatar" aria-hidden="true">
                    {t.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <PageNav />
    </Page>
  )
}
