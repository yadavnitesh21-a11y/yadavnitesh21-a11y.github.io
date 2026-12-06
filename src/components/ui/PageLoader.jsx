/** Small fallback shown while a lazy page chunk loads. */
export default function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
