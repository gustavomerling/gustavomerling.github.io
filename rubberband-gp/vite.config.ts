import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dev: http://localhost:5180/  |  Build: GitHub Pages em gustavomerling.github.io/rubberband-gp/dist/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/rubberband-gp/dist/' : '/',
  plugins: [react()],
  server: {
    port: 5180,
    strictPort: true,
    watch: { awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 30 } },
  },
}))
