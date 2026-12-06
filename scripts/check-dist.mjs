/**
 * Quick post-build sanity check (no browser needed): `npm run check`
 *  - dist/index.html exists and references the entry script
 *  - each route page was emitted as its own lazy chunk
 *  - three.js sits in its own chunk and is NOT preloaded by index.html
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'

const dist = new URL('../dist/', import.meta.url).pathname
const fail = (m) => { console.error('FAIL:', m); process.exitCode = 1 }

if (!existsSync(join(dist, 'index.html'))) { fail('dist/index.html missing, run npm run build first'); process.exit(1) }
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const assets = readdirSync(join(dist, 'assets'))

const pages = ['Home', 'About', 'Experience', 'Research', 'Books', 'Recognition', 'Learning', 'Creator', 'Contact', 'NotFound']
for (const p of pages) {
  const f = assets.find((a) => a.startsWith(`${p}-`) && a.endsWith('.js'))
  f ? console.log(`ok  route chunk ${f} (${(statSync(join(dist, 'assets', f)).size / 1024).toFixed(1)} kB)`) : fail(`no lazy chunk for ${p}`)
}
const three = assets.find((a) => a.startsWith('three-'))
three ? console.log(`ok  three chunk ${three}`) : fail('three chunk missing')
if (three && html.includes(three)) fail('index.html preloads three.js (3D should be lazy)')
else console.log('ok  three.js is not preloaded by index.html')
if (!/<script type="module"[^>]+src="\/assets\/index-/.test(html)) fail('entry script not found in index.html')
for (const f of ['_redirects', 'favicon.svg', 'og-portrait.jpg']) existsSync(join(dist, f)) ? console.log(`ok  ${f}`) : fail(`${f} missing`)
if (!process.exitCode) console.log('\nAll checks passed.')
