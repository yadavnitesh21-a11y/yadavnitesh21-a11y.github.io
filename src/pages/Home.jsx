import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Typewriter from '../components/ui/Typewriter.jsx'
import Counter from '../components/ui/Counter.jsx'
import Portrait from '../components/ui/Portrait.jsx'
import MagneticButton from '../components/ui/MagneticButton.jsx'
import { ArrowIcon } from '../components/ui/Icons.jsx'
import { person, counters, teasers } from '../data/site.js'

/** Home: hero with portrait, typewriter roles, counters and teaser cards. */
export default function Home() {
  const reduce = useReducedMotion()
  return (
    <PageTransition>
      <Seo
        path="/"
        title="Physics Educator, Materials Researcher, Author and Creator"
        description="Prof. Niteshkumar Yadav teaches Engineering Physics at MIT ADT University, Pune, researches functional materials, writes books and makes educational videos."
      />

      {/* Hero: portrait stacks above the text on mobile, sits beside the name on desktop */}
      <section className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col-reverse items-center justify-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:flex-row lg:gap-16">
        <div className="flex-1 text-center lg:text-left">
          <motion.p className="eyebrow mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            Welcome
          </motion.p>
          <motion.h1
            className="text-5xl font-semibold leading-[1.05] sm:text-7xl"
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Prof. <span className="text-gold-grad">Niteshkumar</span> Yadav
          </motion.h1>
          <p className="mt-6 min-h-[2.5em] font-display text-2xl italic text-gold-light sm:text-3xl">
            <Typewriter words={person.roles} />
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/75 lg:mx-0">{person.intro}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <MagneticButton to="/research">Explore research <ArrowIcon width={16} height={16} /></MagneticButton>
            <MagneticButton to="/contact" className="btn-ghost">Get in touch</MagneticButton>
          </div>
        </div>
        <motion.div
          className="w-56 shrink-0 sm:w-64 lg:w-[22rem]"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
        </motion.div>
      </section>

      {/* Counters, each with a caption saying what it counts */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8" aria-label="At a glance">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {counters.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08} className="glass glass-hover p-6 text-center">
              <p className="font-display text-5xl font-semibold text-gold-grad sm:text-6xl">
                <Counter value={c.value} suffix={c.suffix} />
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ivory">{c.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-ivory/60">{c.caption}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Teasers to the other pages */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal className="mb-10">
          <p className="eyebrow mb-3">Explore</p>
          <h2 className="text-4xl font-semibold sm:text-5xl">Around the site</h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teasers.map((t, i) => (
            <Reveal key={t.to} delay={(i % 4) * 0.06}>
              <Link to={t.to} className="glass glass-hover group flex h-full flex-col p-6 hover:-translate-y-1">
                <h3 className="text-2xl font-semibold text-ivory">{t.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">{t.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm text-gold transition group-hover:gap-3">
                  Open <ArrowIcon width={16} height={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}
