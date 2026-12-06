import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import MagneticButton from '../components/ui/MagneticButton.jsx'
import { YouTubeIcon, RedditIcon } from '../components/ui/Icons.jsx'
import { channels, links } from '../data/site.js'

/**
 * Styled thumbnail placeholder drawn in CSS.
 * To use real thumbnails: put images in src/assets/ (for example physicspath-thumb.jpg),
 * import them here and render an <img> instead of this block.
 */
function Thumb({ variant, name }) {
  const physics = variant === 'physics'
  return (
    <div
      className="relative aspect-video overflow-hidden rounded-2xl border border-gold/30"
      style={{
        background: physics
          ? 'repeating-radial-gradient(circle at 30% 60%, rgba(212,175,55,0.22) 0 2px, transparent 2px 18px), repeating-radial-gradient(circle at 70% 60%, rgba(212,175,55,0.22) 0 2px, transparent 2px 18px), linear-gradient(135deg, #0d1530, #2b1055)'
          : 'radial-gradient(circle at 75% 30%, rgba(245,215,122,0.35), transparent 35%), linear-gradient(135deg, #2b1055, #4a1d6e 60%, #05060f)',
      }}
      role="img"
      aria-label={`${name} thumbnail placeholder`}
    >
      {!physics && (
        // simple cartoon face doodle
        <svg className="absolute bottom-4 left-6 h-1/2" viewBox="0 0 80 80" fill="none" stroke="#f5d77a" strokeWidth="2" aria-hidden="true">
          <circle cx="40" cy="40" r="30" /><circle cx="30" cy="34" r="3" fill="#f5d77a" /><circle cx="50" cy="34" r="3" fill="#f5d77a" />
          <path d="M28 54c6-4 18-4 24 0" /><path d="M24 24l10 4M56 24l-10 4" />
        </svg>
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-night/60 text-gold-light ring-1 ring-gold/60 backdrop-blur">
          <YouTubeIcon width={30} height={30} />
        </span>
      </div>
      <p className="absolute bottom-3 right-4 font-display text-2xl font-semibold text-gold-grad">{name}</p>
    </div>
  )
}

export default function Creator() {
  return (
    <PageTransition className="page-wrap">
      <Seo path="/creator" title="Creator" description="PhysicsPath, short Engineering Physics explainers, and Struggle Toons, short animated comedy about everyday adult life." />
      <SectionHeading eyebrow="Creator" title="Two YouTube channels" lead="One explains physics. The other laughs at grown up life." />

      <div className="grid gap-8 lg:grid-cols-2">
        {channels.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.1} className="glass glass-hover p-6 sm:p-8">
            <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.name} on YouTube`}>
              <Thumb variant={c.variant} name={c.name} />
            </a>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-4xl font-semibold text-ivory">{c.name}</h2>
                <p className="text-sm text-gold">{c.handle}</p>
              </div>
              <span className="rounded-full border hairline px-3 py-1 text-xs text-ivory/85">{c.since}</span>
            </div>
            <p className="mt-4 text-lg text-ivory/85">{c.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href={c.subscribe}><YouTubeIcon width={18} height={18} /> Subscribe</MagneticButton>
              <MagneticButton href={c.href} className="btn-ghost">Visit channel</MagneticButton>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a href={links.reddit} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <RedditIcon width={18} height={18} /> Struggle Toons on Reddit
        </a>
      </Reveal>
    </PageTransition>
  )
}
