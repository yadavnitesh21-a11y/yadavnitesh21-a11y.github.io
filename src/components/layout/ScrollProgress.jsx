import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin gold bar at the very top showing how far the page is scrolled. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
      style={{ scaleX, background: 'linear-gradient(90deg, #d4af37, #f5d77a, #d4af37)' }}
    />
  )
}
