import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useFinePointer } from '../../hooks/useMedia.js'

/**
 * A button or link that leans toward the pointer while hovered.
 * The effect only runs on fine pointers and when motion is allowed.
 * Pass `to` for an internal route, `href` for an external link, else it is a <button>.
 */
export default function MagneticButton({ to, href, children, className = 'btn-gold', strength = 0.35, ...rest }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const active = fine && !reduce
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })

  const onMove = (e) => {
    if (!active || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }

  const inner = href ? (
    <a href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} {...rest}>{children}</a>
  ) : to ? (
    <Link to={to} className={className} {...rest}>{children}</Link>
  ) : (
    <button className={className} {...rest}>{children}</button>
  )

  return (
    <motion.span ref={ref} style={{ x, y, display: 'inline-flex' }} onPointerMove={onMove} onPointerLeave={reset}>
      {inner}
    </motion.span>
  )
}
