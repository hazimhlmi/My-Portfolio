import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'

const brokenRibbons = new Map()

export default function TagRibbon({ tags }) {
  const { pathname } = useLocation()
  const ribbon = useRef(null)
  const crack = useRef(null)
  const triggered = useRef(false)
  const [broken, setBroken] = useState(() => brokenRibbons.has(pathname))
  const { contextSafe } = useGSAP(() => {
    const poses = brokenRibbons.get(pathname)
    if (!poses) return
    ribbon.current.querySelectorAll('.ribbon__pill').forEach((pill, index) => {
      if (poses[index]) gsap.set(pill, poses[index])
    })
  }, { scope: ribbon })

  const breakRibbon = contextSafe((event) => {
    if (triggered.current || broken || event.button !== 0) return
    triggered.current = true


    if (prefersReducedMotion()) {
      brokenRibbons.set(pathname, [])
      setBroken(true)
      return
    }

    const section = ribbon.current
    const bounds = section.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const pills = Array.from(section.querySelectorAll('.ribbon__pill')).map((pill) => {
      const rect = pill.getBoundingClientRect()
      return { pill, rect, distance: Math.hypot(rect.left + rect.width / 2 - event.clientX, rect.top + rect.height / 2 - event.clientY) }
    })

    section.classList.add('ribbon--breaking')
    const timeline = gsap.timeline({ onComplete: () => setBroken(true) })
    timeline
      .set(crack.current, { x, y })
      .fromTo(crack.current, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.12, ease: 'power2.out' }, 0)
      .to(crack.current, { opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.18)

    const poses = pills.map(({ pill, rect, distance }, index) => {
      const direction = index % 2 ? -1 : 1
      const pose = {
        y: bounds.bottom - rect.bottom - 16 - (index % 3) * 12,
        x: direction * (6 + (index % 4) * 7),
        rotation: direction * (7 + (index % 5) * 4),
      }
      timeline.to(pill, {
        ...pose,
        duration: 0.65 + (index % 4) * 0.055,
        ease: 'bounce.out',
      }, 0.1 + Math.min(distance / 2500, 0.35))
      return pose
    })
    brokenRibbons.set(pathname, poses)
  })


  const half = Math.ceil(tags.length / 2)
  const rows = [tags.slice(0, half), tags.slice(half)]

  return (
    <section className={broken ? 'ribbon ribbon--broken' : 'ribbon'} aria-label="Skills and interests" ref={ribbon} onDoubleClick={breakRibbon}>
      <svg ref={crack} className="ribbon__crack" viewBox="-96 -80 192 160" aria-hidden="true">
        <path opacity=".35" stroke-width=".7" d="M-91 -12l26 7 16-5 23 15 26-5 24-10 28 6 29-13 M-58-34l-6-18-21-10 M34-41l23 3 22-13 M45 28l17-6 30 11 M-27 25l9 20-11 24 M13 39l-3 20 12 16 M-47 31l-21-8-24 4" />
        <path d="M-86 -42l34 9 20 20 15-3 17 16 15 9 18-2 19 26 38 12 M-25-17l-2-24-19-30 M0 0l10-24 29-17 16-29 M0 0l-24 24-27 6-25 27 M26 9l-4 23 11 30" />
      </svg>
      <div className="ribbon__tilt">
        {rows.map((row, r) => (
          <div key={r} className={`ribbon__row ${r % 2 ? 'ribbon__row--reverse' : ''}`}>
            {[...row, ...row, ...row, ...row].map((tag, i) => (
              <span key={i} className="ribbon__pill" aria-hidden={i >= row.length ? true : undefined}>
                {tag}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
