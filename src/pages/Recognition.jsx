import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { recognition } from '../data/site.js'

// Badge colours by tone: gold = granted or held, purple = in progress, ivory = membership
const BADGE = {
  gold: 'border-gold/60 bg-gold/15 text-gold-light',
  purple: 'border-violet-400/50 bg-royal/60 text-violet-200',
  ivory: 'border-ivory/30 bg-white/5 text-ivory/85',
}

export default function Recognition() {
  return (
    <PageTransition className="page-wrap">
      <Seo path="/recognition" title="Recognition" description="Copyrights, an industrial design application, professional memberships and FDP roles." />
      <SectionHeading eyebrow="Recognition" title="Copyrights, designs and memberships" />
      <ul className="grid gap-6 md:grid-cols-2">
        {recognition.map((r, i) => (
          <Reveal as="li" key={r.title} delay={(i % 2) * 0.08} className="glass glass-hover flex flex-col p-7">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow pt-1">{r.kind}</p>
              <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${BADGE[r.tone]}`}>
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" aria-hidden="true" />
                {r.status}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold leading-snug text-ivory">{r.title}</h2>
            <p className="mt-3 leading-relaxed text-ivory/85">{r.detail}</p>
            {r.link && (
              <a href={r.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-gold underline underline-offset-4">View Web of Science profile</a>
            )}
          </Reveal>
        ))}
      </ul>
    </PageTransition>
  )
}
