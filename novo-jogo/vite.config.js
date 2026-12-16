import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages: o build commitado é servido em gustavomerling.github.io/novo-jogo/dist/
  base: '/novo-jogo/dist/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // Política de cache: o servidor de dev não deixa o navegador guardar
    // módulos antigos. Mudanças aparecem por hot reload, sem reiniciar o servidor.
    headers: { 'Cache-Control': 'no-store' },
  },
})
