import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { navLinks, profile } from '../data/content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  // Hide on scroll down, reveal on scroll up.
  useLenis(({ scroll, direction }) => {
    setScrolled(scroll > 40)
    setHidden(direction === 1 && scroll > 240)
  })

  useEffect(() => setOpen(false), [pathname])

  const onRed = pathname === '/' && !scrolled && !open
  const cls = ['navbar', scrolled && 'is-scrolled', hidden && !open && 'is-hidden', onRed && 'is-on-red', open && 'is-open']
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={cls}>
        <div className="navbar__inner container">
          <Link to="/" className="navbar__logo" aria-label={`${profile.name} — home`}>
            {profile.name}
          </Link>

          <nav className="navbar__nav" aria-label="Main">
            <ul className="navbar__links">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} end={to === '/'}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Button to="/contact" variant={onRed ? 'light' : 'primary'} size="sm" icon={null} className="navbar__cta">
            Let’s talk
          </Button>

          <button
            type="button"
            className="navbar__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      {open && <MobileMenu />}
    </>
  )
}

function MobileMenu() {
  const ref = useRef(null)
  const lenis = useLenis()

  useEffect(() => {
    lenis?.stop()
    return () => lenis?.start()
  }, [lenis])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(ref.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'expo.out' })
      gsap.from('li', { y: 60, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05, delay: 0.1 })
    },
    { scope: ref },
  )

  return (
    <div id="mobile-menu" className="mobile-menu" ref={ref} data-lenis-prevent>
      <ul>
        {navLinks.map(({ to, label }, i) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'}>
              <small>0{i + 1}</small>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <p className="mobile-menu__foot">{profile.email}</p>
    </div>
  )
}
