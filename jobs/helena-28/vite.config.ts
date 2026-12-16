import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/jobs/helena-28/dist/',
  plugins: [react()],
})
