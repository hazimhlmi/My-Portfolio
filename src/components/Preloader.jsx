import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { profile } from '../data/content.js'

export default function Preloader({ onReveal, onDone }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onDone()
        return
      }

      gsap.timeline({ onComplete: onDone })
        .fromTo('.preloader__line', { clipPath: 'inset(-30% 100% -30% -10%)' }, {
          clipPath: 'inset(-30% -10% -30% -10%)',
          duration: 0.68,
          stagger: 0.42,
          ease: 'power1.inOut',
        }, 0.05)
        .fromTo('.preloader__flourish path', { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, duration: 0.38, ease: 'power2.out',
        }, 1.36)
        .addLabel('revealHome', 1.88)
        .call(onReveal, [], 'revealHome')
        .to('.preloader__message', {
          scale: 1.16,
          opacity: 0,
          duration: 0.66,
          ease: 'power2.inOut',
        }, 'revealHome')
        .to(ref.current, {
          yPercent: -100,
          duration: 0.85,
          ease: 'power3.inOut',
        }, 'revealHome+=0.12')
    },
    { scope: ref },
  )

  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <div className="preloader__header">
        <em>MyPortfolio</em>
        <span>01 / 06</span>
      </div>
      <div className="preloader__inner">
        <p className="preloader__message">
          <span className="preloader__clip"><span className="preloader__line preloader__welcome">Welcome to</span></span>
          <span className="preloader__clip"><span className="preloader__line preloader__name">{profile.name}&rsquo;s</span></span>
          <span className="preloader__clip"><em className="preloader__line preloader__portfolio">portfolio</em></span>
          <svg className="preloader__flourish" viewBox="0 0 200 24" aria-hidden="true">
            <path pathLength="1" d="M4 20C49 5 113 1 196 7C154 7 119 12 88 20" />
          </svg>
        </p>
      </div>
    </div>
  )
}
