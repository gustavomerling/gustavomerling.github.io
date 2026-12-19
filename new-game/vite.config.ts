import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No GitHub Pages o jogo fica em gustavomerling.github.io/new-game/dist/; no `npm run dev` continua na raiz.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/new-game/dist/' : '/',
  plugins: [react()],
}));
