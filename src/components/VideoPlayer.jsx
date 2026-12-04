import { useRef, useState } from 'react'
import Icon from './Icon.jsx'

// Custom video player: big play button, progress bar (click to seek) and mute toggle.
export default function VideoPlayer({ src, poster, title = 'Video', badge = 'Demo video' }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const toggle = () => {
    const v = video.current
    if (v.paused) v.play()
    else v.pause()
  }

  const seek = (e) => {
    const v = video.current
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    if (v.duration) v.currentTime = ratio * v.duration
  }

  const seekKey = (e) => {
    const v = video.current
    if (!v.duration) return
    if (e.key === 'ArrowRight') v.currentTime = Math.min(v.currentTime + 5, v.duration)
    if (e.key === 'ArrowLeft') v.currentTime = Math.max(v.currentTime - 5, 0)
  }

  return (
    <div className={`video ${playing ? 'is-playing' : ''}`} data-cursor={playing ? undefined : 'Play'}>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted={muted}
        playsInline
        loop
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        aria-label={title}
      />

      {badge && <span className="video__badge">{badge}</span>}

      <div className="video__overlay">
        <button type="button" className="video__play" onClick={toggle} aria-label={`Play ${title}`}>
          <span className="video__play-icon">
            <Icon name="play" />
          </span>
          <span>{title}</span>
        </button>
      </div>

      <div className="video__controls">
        <button type="button" className="video__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <div
          className="video__progress"
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onClick={seek}
          onKeyDown={seekKey}
        >
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <button type="button" className="video__btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
          <Icon name={muted ? 'mute' : 'volume'} />
        </button>
      </div>
    </div>
  )
}
