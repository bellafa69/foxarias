'use client'

import { useEffect, useRef, useState } from 'react'

// A short scene that plays once when it is mostly on screen and holds on its
// result. Reduced motion: the poster (the finished state) stays still.
//
// Fixes (Dec 2026), shared by every clip row on /logistics:
// - Before playback the frame shows the clip's own first frame (`-start.webp`),
//   so starting no longer jumps from the finished state back to the start.
// - Scrolling partly out of view only pauses; the clip rewinds once it is fully
//   off screen, so nothing visibly snaps back while it can still be seen.
const startFrame = (poster: string) => poster.replace(/-poster\.webp$/, '-start.webp')

export default function ClipVideo({ src, poster, label, eager }: { src: string; poster: string; label: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    let played = false
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.55) {
        if (!played || v.ended) {
          v.currentTime = 0
          played = true
        }
        void v.play().catch(() => {})
      } else if (e.intersectionRatio === 0) {
        v.pause()
        v.currentTime = 0
        played = false
      } else {
        v.pause()
      }
    }, { threshold: [0, 0.55, 1] })
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      src={src}
      poster={reduced ? poster : startFrame(poster)}
      muted
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      aria-label={label}
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
    />
  )
}
