import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import FilterTabs from '../components/ui/FilterTabs.jsx'
import MagneticButton from '../components/ui/MagneticButton.jsx'
import { ScholarIcon, OrcidIcon, ArrowIcon } from '../components/ui/Icons.jsx'
import { research, links } from '../data/site.js'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'journal', label: 'Journal Papers' },
  { value: 'chapter', label: 'Book Chapters' },
  { value: 'conference', label: 'Conferences' },
]
const TYPE_LABEL = { journal: 'Journal paper', chapter: 'Book chapter', conference: 'Conference' }

export default function Research() {
  const [filter, setFilter] = useState('all')
  const items = filter === 'all' ? research : research.filter((r) => r.type === filter)

  return (
    <PageTransition className="page-wrap">
      <Seo path="/research" title="Research" description="Journal papers, book chapters and conference presentations on functional materials, spinel oxides, high-entropy alloys and more." />
      <SectionHeading eyebrow="Research" title="Publications and presentations" lead="Work on functional materials, from spinel oxides and ferrites to high-entropy alloys." />

      <div className="mb-10 flex flex-wrap gap-3">
        <MagneticButton href={links.scholar}><ScholarIcon width={18} height={18} /> Google Scholar</MagneticButton>
        <MagneticButton href={links.orcid} className="btn-ghost"><OrcidIcon width={18} height={18} /> ORCID</MagneticButton>
      </div>

      <FilterTabs id="research" options={FILTERS} value={filter} onChange={setFilter} />

      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {items.map((r) => (
            <motion.li
              layout
              key={r.type + r.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="glass glass-hover flex flex-col p-7"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-light">{TYPE_LABEL[r.type]}</span>
                {r.note && <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-ivory/75">{r.note}</span>}
              </div>
              <h2 className="mt-4 text-2xl font-semibold leading-snug text-ivory">{r.title}</h2>
              <p className="mt-3 text-ivory/75">{r.venue}</p>
              {r.meta && <p className="mt-1 text-sm text-ivory/55">{r.meta}</p>}
              {r.link && (
                <a href={r.link.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light">
                  {r.link.label} <ArrowIcon width={16} height={16} />
                </a>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </PageTransition>
  )
}
