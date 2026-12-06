import { socials } from '../../data/site.js'
import { socialIcon } from './Icons.jsx'

/** Row of round social icon links, used in the footer and on the contact page. */
export default function SocialLinks({ size = 'md', withLabels = false }) {
  const dim = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
  return (
    <ul className={`flex flex-wrap gap-3 ${withLabels ? 'flex-col sm:flex-row' : ''}`}>
      {socials.map((s) => {
        const Icon = socialIcon[s.key]
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className={`group inline-flex items-center gap-3 ${withLabels ? 'glass glass-hover px-4 py-2' : ''}`}
            >
              <span className={`inline-flex ${dim} items-center justify-center rounded-full border hairline text-gold transition group-hover:border-gold group-hover:bg-gold/10 group-hover:text-gold-light`}>
                <Icon />
              </span>
              {withLabels && <span className="text-sm text-ivory/85">{s.label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
