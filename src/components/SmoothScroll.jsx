import { useEffect, useRef } from 'react'
import { ReactLenis } from 'lenis/react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'

// Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const update = (time) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    const lenis = lenisRef.current?.lenis
    lenis?.on('scroll', ScrollTrigger.update)

    return () => {
      gsap.ticker.remove(update)
      lenis?.off('scroll', ScrollTrigger.update)
    }
  }, [])

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, smoothWheel: !prefersReducedMotion(), lerp: 0.1 }}>
      {children}
    </ReactLenis>
  )
}
