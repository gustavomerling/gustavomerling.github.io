import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No GitHub Pages o jogo fica em gustavomerling.github.io/hundred/dist/; no `npm run dev` continua na raiz.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/hundred/dist/' : '/',
  plugins: [react()],
}));
