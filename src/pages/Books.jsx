import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import MagneticButton from '../components/ui/MagneticButton.jsx'
import { books } from '../data/site.js'
import { useFinePointer } from '../hooks/useMedia.js'

/**
 * Book cover drawn entirely in CSS (no external images). Two themes:
 * "mystery" (dark plum with a flask motif) and "ai" (navy with a circuit grid).
 */
function Cover({ book }) {
  const mystery = book.theme === 'mystery'
  return (
    <div
      className="relative aspect-[2/3] w-full overflow-hidden rounded-r-xl rounded-l-sm border border-gold/40"
      style={{
        background: mystery
          ? 'radial-gradient(circle at 50% 35%, rgba(245,215,122,0.25), transparent 45%), linear-gradient(160deg, #2b1055 0%, #12081f 60%, #05060f 100%)'
          : 'linear-gradient(160deg, #0d1530 0%, #1b0f3a 55%, #05060f 100%)',
        boxShadow: 'inset 10px 0 18px -8px rgba(0,0,0,0.7), 0 30px 60px -20px rgba(0,0,0,0.8)',
      }}
    >
      {/* spine shading */}
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 to-transparent" />
      {/* inner gold frame */}
      <div className="absolute inset-4 rounded border border-gold/40" />
      {mystery ? (
        // flask motif
        <svg className="absolute left-1/2 top-[22%] w-1/3 -translate-x-1/2" viewBox="0 0 60 80" fill="none" stroke="#d4af37" strokeWidth="1.5" aria-hidden="true">
          <path d="M22 4h16M25 4v22L8 66a6 6 0 0 0 5.5 8h33a6 6 0 0 0 5.5-8L35 26V4" />
          <path d="M14 56h32" strokeOpacity=".6" />
          <circle cx="26" cy="64" r="2" fill="#f5d77a" /><circle cx="34" cy="60" r="1.5" fill="#f5d77a" />
        </svg>
      ) : (
        // circuit grid motif
        <svg className="absolute inset-x-6 top-[16%] h-1/3" viewBox="0 0 100 60" fill="none" stroke="#d4af37" strokeWidth=".8" aria-hidden="true">
          <path d="M5 10h30v20h30V10h30M5 50h20V30h50v20h20" strokeOpacity=".7" />
          {[[35, 10], [65, 10], [25, 50], [75, 50], [50, 30]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="2.2" fill="#f5d77a" />)}
        </svg>
      )}
      <div className="absolute inset-x-6 bottom-8 text-center">
        <p className="font-display text-[clamp(1.3rem,3vw,1.9rem)] font-semibold leading-tight text-gold-grad">{book.title}</p>
        <div className="gold-rule mx-auto my-3 w-16" />
        <p className="text-[0.7rem] uppercase tracking-[0.2em] text-ivory/85">{book.coverAuthors}</p>
      </div>
    </div>
  )
}

/** Card that tilts in 3D toward the pointer (desktop, motion allowed). */
function TiltCard({ children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const mx = useMotionValue(0.5), my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 160, damping: 18 })
  const active = fine && !reduce
  const onMove = (e) => {
    if (!active) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { mx.set(0.5); my.set(0.5) }
  return (
    <div style={{ perspective: 1000 }}>
      <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={active ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}>
        {children}
      </motion.div>
    </div>
  )
}

export default function Books() {
  return (
    <PageTransition className="page-wrap">
      <Seo path="/books" title="Books" description="The Last Experiment, a Professor Arjun Mishra mystery, AI Drafts, the Teacher Decides, and From Data to DOI." />
      <SectionHeading eyebrow="Books" title="Stories and guides" lead="A campus mystery and a practical book on using AI in teaching." />

      <div className="grid gap-12 md:grid-cols-2">
        {books.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.1} className="glass p-6 sm:p-8">
            <div className="mx-auto max-w-[17rem]">
              <TiltCard><Cover book={b} /></TiltCard>
            </div>
            <div className="mt-8 text-center">
              <h2 className="text-3xl font-semibold text-ivory">{b.title}</h2>
              {b.subtitle && <p className="mt-1 font-display text-lg italic text-gold-light">{b.subtitle}</p>}
              <p className="mt-3 text-sm text-ivory/85">{b.authors}</p>
              <p className="mt-1 text-sm text-ivory/75">{b.format}, {b.date}</p>
              <div className="mt-6 flex justify-center">
                <MagneticButton href={b.href} aria-label={`Buy ${b.title} on ${b.store || 'Amazon'}`}>View on {b.store || 'Amazon'}</MagneticButton>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </PageTransition>
  )
}
