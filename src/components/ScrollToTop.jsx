import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { ScrollTrigger } from '../lib/gsap.js'

// Jump to top on every route change and refresh ScrollTrigger positions.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (lenis) lenis.scrollTo(target ?? 0, { immediate: true })
    else if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo(0, 0)
    ScrollTrigger.refresh()
  }, [pathname, hash, lenis])

  return null
}
