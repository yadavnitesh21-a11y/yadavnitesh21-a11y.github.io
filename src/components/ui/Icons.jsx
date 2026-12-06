/**
 * Small inline SVG icon set (no icon font, no extra requests).
 * Every icon uses currentColor so it inherits the gold or ivory text colour.
 */
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true, focusable: 'false' }

export const LinkedInIcon = (p) => (
  <svg {...base} {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>
)
export const ScholarIcon = (p) => (
  <svg {...base} {...p}><path d="M12 2 1 9l11 7 9-5.73V17h2V9z"/><path d="M5 13.2V17c0 2.2 3.13 4 7 4s7-1.8 7-4v-3.8l-7 4.46z"/></svg>
)
export const OrcidIcon = (p) => (
  <svg {...base} {...p}><path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM8.1 17.4H6.6V7.9h1.5zm-.75-10.9a.98.98 0 1 1 0-1.96.98.98 0 0 1 0 1.96zM10.2 7.9h4.06c3.86 0 5.56 2.77 5.56 4.75 0 2.16-1.7 4.75-5.55 4.75H10.2zm1.5 1.36v6.78h2.4c3.43 0 4.2-2.6 4.2-3.39 0-1.29-.83-3.39-4.25-3.39z"/></svg>
)
export const YouTubeIcon = (p) => (
  <svg {...base} {...p}><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.3V8.7L15.5 12z"/></svg>
)
export const RedditIcon = (p) => (
  <svg {...base} {...p}><path d="M22 12.1a2.2 2.2 0 0 0-3.73-1.58 10.8 10.8 0 0 0-5.8-1.84l1-4.6 3.2.68a1.56 1.56 0 1 0 .16-.77l-3.58-.76a.4.4 0 0 0-.47.3l-1.1 5.14a10.8 10.8 0 0 0-5.88 1.84 2.2 2.2 0 1 0-2.42 3.6 4.3 4.3 0 0 0 0 .66c0 3.37 3.92 6.1 8.76 6.1s8.76-2.73 8.76-6.1a4.3 4.3 0 0 0 0-.66A2.2 2.2 0 0 0 22 12.1zM7 13.66a1.56 1.56 0 1 1 1.56 1.56A1.56 1.56 0 0 1 7 13.66zm8.72 4.13a5.76 5.76 0 0 1-3.72 1.16 5.76 5.76 0 0 1-3.72-1.16.4.4 0 0 1 .57-.57 4.97 4.97 0 0 0 3.15.94 4.97 4.97 0 0 0 3.15-.94.4.4 0 1 1 .57.57zm-.28-2.57A1.56 1.56 0 1 1 17 13.66a1.56 1.56 0 0 1-1.56 1.56z"/></svg>
)
export const MailIcon = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
)
export const ArrowIcon = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
)
export const ArrowUpIcon = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19V5M6 11l6-6 6 6"/></svg>
)
export const DownloadIcon = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>
)
export const ChevronIcon = (p) => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m6 9 6 6 6-6"/></svg>
)

/** Map a social `key` from data/site.js to its icon component. */
export const socialIcon = { linkedin: LinkedInIcon, scholar: ScholarIcon, orcid: OrcidIcon, youtube: YouTubeIcon, reddit: RedditIcon }
