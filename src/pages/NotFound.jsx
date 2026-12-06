import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import MagneticButton from '../components/ui/MagneticButton.jsx'

/** Catch-all 404. The background scene shows the purple tinted atom. */
export default function NotFound() {
  return (
    <PageTransition className="mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <Seo path="/404" title="Lost in space" description="This page could not be found." />
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="text-6xl font-semibold sm:text-8xl"><span className="text-gold-grad">Lost</span> in space</h1>
      <p className="mt-6 max-w-md text-lg text-ivory/70">This page drifted out of orbit. Let us get you back to solid ground.</p>
      <div className="mt-10"><MagneticButton to="/">Back to home</MagneticButton></div>
    </PageTransition>
  )
}
