import { motion } from 'framer-motion'

/** Pill style filter tabs with an animated gold indicator. */
export default function FilterTabs({ options, value, onChange, id }) {
  return (
    <div role="tablist" aria-label="Filter" className="mb-10 flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={`relative rounded-full px-5 py-2 text-sm transition ${active ? 'text-night' : 'border hairline text-ivory/80 hover:text-ivory'}`}
          >
            {active && <motion.span layoutId={`filter-${id}`} className="absolute inset-0 rounded-full bg-gold-grad" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative font-medium">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
