import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dev: porta fixa 5220 com HMR. Build: base da subpasta no GitHub Pages.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/notebook-game/dist/' : '/',
  plugins: [react()],
  server: { port: 5220, strictPort: true },
}));
