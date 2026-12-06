import { useEffect, useRef } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia.js'

/**
 * Soft gold glow that trails the mouse. Only rendered for fine pointers
 * (desktop) and never under prefers-reduced-motion. Uses rAF and transforms,
 * no React state per frame.
 */
export default function CursorGlow() {
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    if (!fine || reduce) return
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2, x = tx, y = ty, raf
    const onMove = (e) => { tx = e.clientX; ty = e.clientY }
    const tick = () => {
      x += (tx - x) * 0.15
      y += (ty - y) * 0.15
      if (ref.current) ref.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [fine, reduce])

  if (!fine || reduce) return null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[400px] w-[400px] rounded-full mix-blend-screen"
      style={{ background: 'radial-gradient(circle, rgba(245,215,122,0.13) 0%, rgba(212,175,55,0.06) 35%, transparent 70%)' }}
    />
  )
}
