import { motion, useReducedMotion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Portrait from '../components/ui/Portrait.jsx'
import { about } from '../data/site.js'

/** Animated skill chips: pop in one after another as the group scrolls into view. */
function Chips({ items }) {
  const reduce = useReducedMotion()
  return (
    <motion.ul
      className="flex flex-wrap gap-3"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
    >
      {items.map((s) => (
        <motion.li
          key={s}
          className="chip"
          variants={{ hidden: { opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
          whileHover={reduce ? undefined : { y: -3, borderColor: 'rgba(245,215,122,0.7)' }}
        >
          {s}
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function About() {
  return (
    <PageTransition className="page-wrap">
      <Seo path="/about" title="About" description="Career objective, teaching philosophy, languages, hobbies and skills of Prof. Niteshkumar Yadav." />
      <SectionHeading eyebrow="About" title="A passion for physics, and for teaching it" />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="space-y-8">
          <Reveal className="glass p-8">
            <h2 className="text-3xl font-semibold text-gold-light">Career objective</h2>
            <p className="mt-4 text-lg leading-relaxed text-ivory/80">{about.objective}</p>
          </Reveal>
          <Reveal className="glass p-8" delay={0.05}>
            <h2 className="text-3xl font-semibold text-gold-light">Teaching philosophy</h2>
            <p className="mt-4 text-lg leading-relaxed text-ivory/80">{about.philosophy}</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal className="glass p-8">
              <h2 className="text-2xl font-semibold text-gold-light">Languages</h2>
              <ul className="mt-4 space-y-2 text-ivory/80">{about.languages.map((l) => <li key={l}>{l}</li>)}</ul>
            </Reveal>
            <Reveal className="glass p-8" delay={0.05}>
              <h2 className="text-2xl font-semibold text-gold-light">Hobbies</h2>
              <ul className="mt-4 space-y-2 text-ivory/80">{about.hobbies.map((h) => <li key={h}>{h}</li>)}</ul>
            </Reveal>
          </div>
        </div>

        <Reveal className="mx-auto w-64 sm:w-72 lg:w-full">
          <Portrait />
        </Reveal>
      </div>

      <section className="mt-16 space-y-10">
        <Reveal>
          <h2 className="mb-5 text-3xl font-semibold">Teaching skills</h2>
          <Chips items={about.teachingSkills} />
        </Reveal>
        <Reveal>
          <h2 className="mb-5 text-3xl font-semibold">Research skills</h2>
          <Chips items={about.researchSkills} />
        </Reveal>
      </section>
    </PageTransition>
  )
}
