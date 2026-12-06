import portrait from '../../assets/portrait.jpg'

/**
 * The portrait in a gold hairline frame with an offset gold corner line.
 * Lazy loaded; intrinsic size given to avoid layout shift (975 x 1104).
 */
export default function Portrait({ className = '', eager = false }) {
  return (
    <figure className={`relative ${className}`}>
      <div className="absolute -inset-3 rounded-[1.75rem] border hairline" aria-hidden="true" />
      <div className="absolute -bottom-5 -right-5 h-2/3 w-2/3 rounded-[1.75rem] border border-gold/20" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-3xl border border-gold/40 shadow-glow-lg">
        <img
          src={portrait}
          alt="Prof. Niteshkumar Yadav"
          width="975"
          height="1104"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-auto w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" aria-hidden="true" />
      </div>
    </figure>
  )
}
