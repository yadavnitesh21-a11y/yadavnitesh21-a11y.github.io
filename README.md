# Prof. Niteshkumar Yadav: personal website

React 18 + Vite + React Router v6 + Tailwind CSS + Framer Motion + Three.js
(@react-three/fiber and @react-three/drei). Every page is a lazy route and the
3D background is lazy loaded, so three.js never blocks first paint.

## Quick start

```bash
npm install        # install dependencies (Node 18+; built and tested on Node 22)
npm run dev        # local dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run check      # optional: sanity check dist/ (route chunks, three.js kept lazy)
```

## Project layout

```
public/              static files copied as is (favicon, _redirects, og-portrait.jpg, cv.pdf goes here)
src/data/site.js     ALL text content: edit copy, links, publications, FDPs here
src/assets/          portrait.jpg (imported, hashed by Vite)
src/components/
  layout/            Navbar, Footer, Layout (mounts the single 3D canvas), scroll bar, cursor glow, Lenis
  three/             SceneCanvas + Atom, Lattice, Starfield, WavePlane (shader), Helix, presets.js
  ui/                Seo (react-helmet-async), Reveal, MagneticButton, Portrait, Typewriter, etc.
src/pages/           one file per route (lazy loaded)
```

The 3D scene is one persistent `<Canvas>` mounted in `Layout.jsx`, outside the
routes. `src/components/three/presets.js` maps each route to a focus object,
camera position and tint; the camera flies there with damping. Under
`prefers-reduced-motion` the canvas switches to `frameloop="demand"` and shows a
static frame, the cursor glow and smooth scroll are turned off, and page
transitions become simple fades.

## Contact form (Formspree)

1. Create a form at https://formspree.io and copy its ID (the part after `/f/`).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=yourFormId`
   (on Vercel or Netlify add it as an environment variable instead).
3. Rebuild. Without the variable the form opens the visitor's email app
   (mailto to yadavnitesh21@gmail.com) with the message filled in.

Optional: set `VITE_SITE_URL=https://your-domain` so Open Graph tags use absolute URLs
(recommended for link previews on LinkedIn and WhatsApp).

## Placeholders to replace

| What | Where |
| --- | --- |
| CV | Add the real file as `public/cv.pdf` (the "Download CV" buttons link to `/cv.pdf`). Then delete `public/CV_PLACEHOLDER.txt`. |
| YouTube thumbnails | `src/pages/Creator.jsx`, component `Thumb`. Put images in `src/assets/`, import them and render an `<img>` in place of the CSS placeholder. |
| Portrait / share image | `src/assets/portrait.jpg` (site) and `public/og-portrait.jpg` (Open Graph). |

## Deploy

### Vercel
`vercel.json` already rewrites every path to `index.html` so deep links like
`/research` work. Import the repo in Vercel (framework: Vite, build `npm run build`,
output `dist`) or run `npx vercel`.

### Netlify
`netlify.toml` sets the build command and publish folder, and
`public/_redirects` (`/* /index.html 200`) handles SPA routing. Import the repo
in Netlify or run `npx netlify deploy --prod --dir=dist` after a build.

## Content rules

* Plain wording, no em or en dashes in visible text (write "to" for ranges).
* Never add home address, phone, date of birth, family details, religion or marital status.

## Use this as your own template

The code is MIT licensed, so feel free to fork it. Everything personal lives in
`src/data/site.js` and `src/assets/portrait.jpg`: swap those for your own text
and photo and the whole site updates. The portrait and personal content are not
covered by the MIT license.

## GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to
`main`. In the repo, set Settings → Pages → Source to "GitHub Actions". The
workflow copies `index.html` to `404.html` so deep links like `/research` work.
