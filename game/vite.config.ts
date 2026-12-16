import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// COOP/COEP headers enable SharedArrayBuffer for the SPH Web Worker (shared particle buffers).
const crossOriginIsolation = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built game works when served from a subfolder (e.g. /game/ on GitHub Pages).
  base: './',
  plugins: [react()],
  worker: {
    format: 'es',
  },
  server: {
    headers: crossOriginIsolation,
  },
  preview: {
    headers: crossOriginIsolation,
  },
})
