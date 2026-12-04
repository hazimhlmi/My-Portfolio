import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap.js'

// Page wrapper: any element with [data-reveal] fades up as it scrolls into view.
export default function Page({ children, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    (_context, contextSafe) => {
      const items = gsap.utils.toArray('[data-reveal]')
      if (!items.length || prefersReducedMotion()) return

      gsap.set(items, { opacity: 0, y: 20 })

      const show = contextSafe((batch, immediate = false) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: immediate ? 0 : 0.28,
          ease: 'power3.out',
          stagger: immediate ? 0 : { amount: 0.14 },
          overwrite: 'auto',
          clearProps: 'opacity,transform',
        })
      })

      const revealOnFocus = (event) => {
        const pending = items.filter((item) => item.contains(event.target))
        if (pending.length) show(pending, true)
      }
      const page = ref.current
      page.addEventListener('focusin', revealOnFocus)

      ScrollTrigger.batch(items, {
        start: 'top 94%',
        once: true,
        onEnter: (batch) => show(batch),
      })

      return () => page.removeEventListener('focusin', revealOnFocus)
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`page ${className}`}>
      {children}
    </div>
  )
}
