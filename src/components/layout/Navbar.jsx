import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, links } from '../../data/site.js'
import { DownloadIcon } from '../ui/Icons.jsx'
import MagneticButton from '../ui/MagneticButton.jsx'

/**
 * Sticky glass navbar: gold logo, page links with an animated active pill,
 * a Download CV button (placeholder /cv.pdf) and a mobile hamburger menu.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname]) // close the menu after navigating
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    // lock page scroll while the mobile menu is open
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${scrolled || open ? 'glass' : 'border border-transparent'}`}
      >
        <Link to="/" className="font-display text-2xl font-semibold text-gold-grad" aria-label="N. Yadav, home">
          N. Yadav
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className="relative block rounded-full px-3 py-2 text-sm">
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full border border-gold/50 bg-gold/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className={`relative ${isActive ? 'text-gold-light' : 'text-ivory/85 hover:text-ivory'}`}>{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {links.cv && <span className="hidden sm:inline-flex">
            <MagneticButton href={links.cv} className="btn-gold !px-4 !py-2" download>
              <DownloadIcon width={16} height={16} /> Download CV
            </MagneticButton>
          </span>}
          {/* Hamburger (below xl) */}
          <button
            type="button"
            className="relative h-10 w-10 rounded-full border hairline xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-gold transition ${open ? 'rotate-45' : '-translate-y-[5px]'}`} />
            <span className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-gold transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-gold transition ${open ? '-rotate-45' : 'translate-y-[5px]'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="glass mx-auto mt-2 max-w-7xl p-4 xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="grid grid-cols-2 gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `block rounded-xl px-4 py-3 text-base ${isActive ? 'border border-gold/50 bg-gold/10 text-gold-light' : 'text-ivory/85 hover:bg-white/5'}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {links.cv && <a href={links.cv} download className="btn-gold mt-4 w-full">
              <DownloadIcon width={16} height={16} /> Download CV
            </a>}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
