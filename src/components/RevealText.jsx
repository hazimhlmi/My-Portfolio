import { useRef } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap.js'
import { useApp } from '../lib/app-context.js'

// Headline that reveals line-by-line from behind a mask.
// `scroll` = wait until the heading scrolls into view.
export default function RevealText({ as: Tag = 'h2', children, className = '', scroll = false, delay = 0 }) {
  const ref = useRef(null)
  const { ready } = useApp()

  useGSAP(
    () => {
      if (!ready) return
      const el = ref.current
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 })
        return
      }
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 })
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.09,
            delay,
            scrollTrigger: scroll ? { trigger: el, start: 'top 85%', once: true } : undefined,
          })
        },
      })
      return () => split.revert()
    },
    { dependencies: [ready], scope: ref },
  )

  return (
    <Tag ref={ref} className={`reveal-text ${className}`}>
      {children}
    </Tag>
  )
}
