import { motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'

/**
 * Wraps each page: fade and slide in, fade out. Also scrolls to top on mount.
 * With reduced motion it only cross fades.
 */
export default function PageTransition({ children, className = '' }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    // Jump to top on each new page. Lenis (if running) is exposed on window.
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [])
  return (
    <motion.main
      id="main"
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -16 }}
      transition={{ duration: reduce ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
