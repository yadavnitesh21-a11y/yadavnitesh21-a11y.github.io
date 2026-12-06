import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout.jsx'
import PageLoader from './components/ui/PageLoader.jsx'

// Every page is its own chunk so visitors only download what they open.
const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Experience = lazy(() => import('./pages/Experience.jsx'))
const Research = lazy(() => import('./pages/Research.jsx'))
const Books = lazy(() => import('./pages/Books.jsx'))
const Recognition = lazy(() => import('./pages/Recognition.jsx'))
const Learning = lazy(() => import('./pages/Learning.jsx'))
const Creator = lazy(() => import('./pages/Creator.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  const location = useLocation()
  return (
    // Layout holds the navbar, footer and the single persistent 3D canvas.
    // Only the routed content below swaps, so the canvas never remounts.
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/research" element={<Research />} />
            <Route path="/books" element={<Books />} />
            <Route path="/recognition" element={<Recognition />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/creator" element={<Creator />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </Layout>
  )
}
