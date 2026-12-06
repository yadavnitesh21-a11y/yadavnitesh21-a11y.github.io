import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { experience, education } from '../data/site.js'

/** One entry on the vertical gold timeline. */
function TimelineItem({ title, org, period, points, i }) {
  return (
    <Reveal as="li" delay={i * 0.06} className="relative pl-10 sm:pl-14">
      {/* gold node on the line */}
      <span className="absolute left-0 top-2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-gold bg-night shadow-glow" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-gold-light" />
      </span>
      <div className="glass glass-hover p-6 sm:p-8">
        <p className="eyebrow">{period}</p>
        <h3 className="mt-2 text-2xl font-semibold text-ivory sm:text-3xl">{title}</h3>
        <p className="mt-1 text-ivory/70">{org}</p>
        {points && (
          <ul className="mt-4 space-y-2">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-ivory/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  )
}

function Timeline({ items }) {
  return (
    <ol className="relative ml-3 space-y-8 border-l border-gold/40">
      {items.map((it, i) => <TimelineItem key={it.title + it.period} {...it} i={i} />)}
    </ol>
  )
}

export default function Experience() {
  return (
    <PageTransition className="page-wrap">
      <Seo path="/experience" title="Experience" description="Teaching experience at MIT ADT University and MANET, Pune, and education from B.Sc. Physics to Ph.D. research." />
      <SectionHeading eyebrow="Experience" title="Eleven years in the physics classroom" lead="Teaching Engineering Physics and Nautical Physics since July 2015." />

      <h2 className="mb-8 text-3xl font-semibold">Teaching</h2>
      <Timeline items={experience.map((e) => ({ title: e.role, org: e.org, period: e.period, points: e.points }))} />

      <h2 className="mb-8 mt-20 text-3xl font-semibold">Education</h2>
      <Timeline items={education} />
    </PageTransition>
  )
}
