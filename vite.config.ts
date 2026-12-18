import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the site works at any GitHub Pages path.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1500,
  },
})
