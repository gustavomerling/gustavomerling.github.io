import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dev: porta fixa 5220 com HMR. Build: base da subpasta no GitHub Pages.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/notebook-game/dist/' : '/',
  plugins: [react()],
  server: {
    port: 5220,
    strictPort: true,
    // Polling makes the watcher reliably notice edits on Windows (the
    // native fs.watch intermittently misses rewrites/renames/new files,
    // which forced manual `npm run dev` restarts to see updates).
    watch: { usePolling: true, interval: 100 },
  },
}));
