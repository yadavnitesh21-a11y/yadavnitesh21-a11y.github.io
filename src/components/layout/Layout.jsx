import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollProgress from './ScrollProgress.jsx'
import BackToTop from './BackToTop.jsx'
import CursorGlow from './CursorGlow.jsx'
import SmoothScroll from './SmoothScroll.jsx'

// The 3D background is lazy loaded so three.js never blocks first paint.
const SceneCanvas = lazy(() => import('../three/SceneCanvas.jsx'))

/**
 * Shared shell. The single R3F canvas is mounted here, outside <Routes>,
 * so it persists across navigation; only its camera, tint and focus change.
 */
export default function Layout({ children }) {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
        Skip to content
      </a>

      {/* Static gradient behind the canvas, visible while three.js loads */}
      <div aria-hidden="true" className="fixed inset-0 -z-20" style={{ background: 'radial-gradient(ellipse at 20% 10%, rgba(43,16,85,0.55), transparent 55%), radial-gradient(ellipse at 85% 90%, rgba(43,16,85,0.35), transparent 50%), #05060f' }} />
      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <Suspense fallback={null}>
          <SceneCanvas pathname={pathname} />
        </Suspense>
      </div>
      {/* Vignette keeps text readable over the scene */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5]" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,6,15,0.75) 100%)' }} />
      <div className="grain" aria-hidden="true" />

      <SmoothScroll />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <div className="relative z-10 min-h-screen">{children}</div>
      <Footer />
      <BackToTop />
    </>
  )
}
