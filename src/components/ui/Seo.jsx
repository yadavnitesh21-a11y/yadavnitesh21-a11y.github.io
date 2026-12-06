import { Helmet } from 'react-helmet-async'

// Optional absolute site URL (set VITE_SITE_URL at build time) so Open Graph
// tags carry full URLs. Falls back to relative paths when it is not set.
const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
const DEFAULT_IMAGE = '/og-portrait.jpg'

/**
 * Per page <title>, meta description and Open Graph / Twitter tags.
 */
export default function Seo({ title, description, path = '/', image = DEFAULT_IMAGE }) {
  const fullTitle = title ? `${title} | Prof. Niteshkumar Yadav` : 'Prof. Niteshkumar Yadav'
  const url = `${SITE_URL}${path}`
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Prof. Niteshkumar Yadav" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:alt" content="Prof. Niteshkumar Yadav" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  )
}
