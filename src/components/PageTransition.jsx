import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import { navLinks } from '../data/content.js'

// Red curtain that wipes away revealing the new page on every route change.
export default function PageTransition() {
  const { pathname } = useLocation()
  const ref = useRef(null)
  const label = useRef(null)
  const prev = useRef(pathname)
  const title = navLinks.find((link) => link.to === pathname)?.label ?? 'Not found'

  useLayoutEffect(() => {
    if (prev.current === pathname) return
    prev.current = pathname
    if (prefersReducedMotion()) return

    const curtain = ref.current
    const letters = Array.from(label.current.children)
    const animation = gsap.context(() => {
      gsap
        .timeline()
        .set(curtain, { yPercent: 0, autoAlpha: 1 })
        .fromTo(
          letters,
          { clipPath: 'inset(-15% 105% -15% -5%)' },
          {
            clipPath: 'inset(-15% -5% -15% -5%)',
            duration: 0.24,
            stagger: { amount: 0.36 },
            ease: 'power2.out',
          },
        )
        .to(curtain, { yPercent: -100, duration: 0.68, ease: 'power3.inOut' }, '+=0.1')
        .set(curtain, { autoAlpha: 0 })
    }, curtain)

    return () => animation.revert()
  }, [pathname, title])

  return (
    <div key={pathname} className="curtain" ref={ref} aria-hidden="true">
      <span className="curtain__label" ref={label}>
        {Array.from(title, (character, index) => (
          <span className="curtain__letter" key={index}>{character}</span>
        ))}
      </span>
    </div>
  )
}
