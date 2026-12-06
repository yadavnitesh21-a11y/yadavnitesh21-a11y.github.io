import { Link } from 'react-router-dom'
import SocialLinks from '../ui/SocialLinks.jsx'
import { person } from '../../data/site.js'

/** Site footer: logo, tagline, social icons and copyright. */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t hairline bg-night/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="font-display text-3xl font-semibold text-gold-grad">N. Yadav</Link>
          <p className="mt-2 max-w-sm text-sm text-ivory/80">{person.tagline}</p>
        </div>
        <SocialLinks />
      </div>
      <div className="gold-rule opacity-40" aria-hidden="true" />
      <p className="py-6 text-center text-xs tracking-wide text-ivory/70">© 2026 Niteshkumar Yadav</p>
    </footer>
  )
}
