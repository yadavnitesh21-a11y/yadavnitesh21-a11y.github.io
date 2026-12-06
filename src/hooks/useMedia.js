import { useEffect, useState } from 'react'

/**
 * Subscribe to a CSS media query. Returns false during SSR or before mount.
 */
export function useMediaQuery(query) {
  const get = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false)
  const [matches, setMatches] = useState(get)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/** True when the user asked the OS to reduce motion. */
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
/** True on small screens; used to lighten the 3D scene. */
export const useIsMobile = () => useMediaQuery('(max-width: 768px)')
/** True only for a precise pointer that can hover (desktop mouse / trackpad). */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
