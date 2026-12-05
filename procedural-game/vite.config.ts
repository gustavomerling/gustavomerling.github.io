/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages: o build commitado é servido em gustavomerling.github.io/procedural-game/dist/
export default defineConfig({
  base: '/procedural-game/dist/',
  plugins: [react()],
  server: {
    // Só recarrega quando o arquivo parou de mudar: quem reescreve o arquivo inteiro (editor, Claude)
    // passa por um instante com ele vazio, e o HMR pegava essa versão sem exports.
    watch: { awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 30 } },
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
})
