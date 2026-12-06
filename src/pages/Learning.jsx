import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import FilterTabs from '../components/ui/FilterTabs.jsx'
import { ChevronIcon } from '../components/ui/Icons.jsx'
import { learning } from '../data/site.js'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'nptel', label: 'NPTEL' },
  { value: 'fdp', label: 'FDP' },
  { value: 'conf', label: 'Conference and Seminar' },
]
const CAT_LABEL = { nptel: 'NPTEL', fdp: 'FDP', conf: 'Conference and Seminar' }

/** Collapsible year group (accordion). */
function YearGroup({ year, items, open, onToggle }) {
  const id = `year-${year}`
  return (
    <li className="glass overflow-hidden">
      <h2>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8">
          <span className="font-display text-3xl font-semibold text-gold-grad">{year}</span>
          <span className="flex items-center gap-3 text-sm text-ivory/80">
            {items.length} {items.length === 1 ? 'item' : 'items'}
            <ChevronIcon className={`text-gold transition-transform ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h2>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <ul className="space-y-3 border-t hairline px-6 pb-6 pt-4 sm:px-8">
              {items.map((it) => (
                <li key={it.title} className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-semibold text-ivory">{it.title}</p>
                    <p className="text-sm text-ivory/80">{it.by}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                    <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-[0.7rem] uppercase tracking-wider text-gold">{CAT_LABEL[it.cat]}</span>
                    <span className="text-sm text-ivory/75">{it.when}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Learning() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState({ 2026: true }) // newest year open by default
  const groups = learning
    .map((g) => ({ ...g, items: filter === 'all' ? g.items : g.items.filter((i) => i.cat === filter) }))
    .filter((g) => g.items.length)

  return (
    <PageTransition className="page-wrap">
      <Seo path="/learning" title="Learning" description="NPTEL courses, faculty development programmes, conferences and seminars, grouped by year." />
      <SectionHeading eyebrow="Learning" title="Certifications and FDPs" lead="Courses, programmes and events attended, newest first." />
      <FilterTabs id="learning" options={FILTERS} value={filter} onChange={setFilter} />
      <ul className="space-y-4">
        {groups.map((g) => (
          <YearGroup key={g.year} year={g.year} items={g.items} open={!!open[g.year]} onToggle={() => setOpen((o) => ({ ...o, [g.year]: !o[g.year] }))} />
        ))}
      </ul>
    </PageTransition>
  )
}
