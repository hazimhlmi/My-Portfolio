import { useId } from 'react'

// Placeholder portrait until a real photo is added.
export default function Silhouette({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const shape =
    'M200 56c-54 0-92 42-92 102 0 40 15 72 37 92l-3 32c-64 10-114 42-134 94C0 398-2 440-2 520h404c0-80-2-122-6-144-20-52-70-84-134-94l-3-32c22-20 37-52 37-92 0-60-38-102-92-102z'

  return (
    <svg className={`silhouette ${className}`} viewBox="0 0 400 520" role="img" aria-label="Portrait placeholder">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b0a06" />
          <stop offset="1" stopColor="#110303" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0.42" cy="0.22" r="0.55">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={shape} fill={`url(#${id}-fill)`} />
      <path d={shape} fill={`url(#${id}-shine)`} />
    </svg>
  )
}
