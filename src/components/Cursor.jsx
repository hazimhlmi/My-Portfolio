import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap.js'

// Soft follower dot. The system cursor stays visible (accessibility) — this only adds feedback.
export default function Cursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const root = document.documentElement

    const move = (e) => {
      root.classList.add('has-cursor')
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const over = (e) => {
      const interactive = e.target.closest('a, button, input, textarea, label, [role="slider"], [data-cursor]')
      const text = e.target.closest('[data-cursor]')?.dataset.cursor || ''
      el.classList.toggle('is-hover', !!interactive)
      el.classList.toggle('has-label', !!text)
      setLabel(text)
    }
    const leave = () => root.classList.remove('has-cursor')

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
      root.classList.remove('has-cursor')
    }
  }, [])

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}
