import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'

// Number that counts up when it scrolls into view.
export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (prefersReducedMotion()) {
        el.textContent = `${value}${suffix}`
        return
      }
      const obj = { v: 0 }
      gsap.to(obj, {
        v: value,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.v)}${suffix}`
        },
      })
    },
    { scope: ref },
  )

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      0{suffix}
    </span>
  )
}
