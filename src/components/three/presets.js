/**
 * Route to scene mapping.
 * Each focus object lives at its own spot in one shared world; the camera flies
 * between spots. `offset` nudges the look-at target so on desktop the object
 * sits to the right of the page text. Tint colours the atom glow and key light.
 */
export const FOCUS_POS = {
  atom: [0, 0, 0],
  lattice: [16, 3, -6],
  wave: [0, -12, -2],
  helix: [-16, 2, -6],
}

const GOLD = '#d4af37'
const PURPLE = '#8b5cf6'

const P = {
  atom: { focus: 'atom', cam: [0, 0.6, 9], tint: GOLD, side: 3.4 },
  lattice: { focus: 'lattice', cam: [16, 4, 3], tint: GOLD },
  wave: { focus: 'wave', cam: [0, -6.5, 8], tint: '#e6c25a' },
  helix: { focus: 'helix', cam: [-16, 2.5, 5], tint: GOLD },
  atomPurple: { focus: 'atom', cam: [0, 0.4, 9.5], tint: PURPLE },
}

const ROUTES = {
  '/': P.atom,
  '/about': P.atom,
  '/research': P.lattice,
  '/recognition': P.lattice,
  '/experience': P.wave,
  '/learning': P.wave,
  '/books': P.helix,
  '/creator': P.helix,
  '/contact': P.atomPurple,
}

/** Unknown paths (the 404 page) get the purple atom. */
export function presetFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return ROUTES[clean] || P.atomPurple
}
