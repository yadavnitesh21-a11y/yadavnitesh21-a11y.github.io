import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config.
// manualChunks keeps the heavy 3D libraries out of the main bundle so the
// first paint only needs React, the router and the page that was requested.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vite's preload helper and CJS interop helpers are shared by everything.
          // Pin them to a tiny chunk, otherwise Rollup may tuck them inside the 3D
          // chunk and the entry would then eagerly preload three.js.
          if (id.includes('preload-helper') || id.includes('commonjsHelpers')) return 'runtime'
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/three/')) return 'three'
          // Everything the 3D scene pulls in (R3F, drei and their helpers such as
          // react-reconciler, zustand, its-fine) stays in the lazy 3D chunks.
          if (/@react-three|three-stdlib|troika|maath|react-reconciler|zustand|its-fine|suspend-react|camera-controls|stats-gl|meshline|@monogrid|hls\.js|detect-gpu|three-mesh-bvh/.test(id)) return 'r3f'
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
          if (id.includes('react-router') || id.includes('@remix-run')) return 'router'
          if (id.includes('/react-dom/') || id.includes('/react/') || id.includes('/scheduler/')) return 'react'
          // Anything else is left to Rollup, so it lands next to the code that uses it
          return undefined
        },
      },
    },
  },
})
