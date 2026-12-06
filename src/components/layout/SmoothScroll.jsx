import { useEffect } from 'react'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from '../../hooks/useMedia.js'

/**
 * Lenis smooth scrolling. Disabled under reduced motion (native scroll is used).
 * The instance is exposed on window.__lenis so other components can scroll.
 */
export default function SmoothScroll() {
  const reduce = usePrefersReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    window.__lenis = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis }
  }, [reduce])
  return null
}
