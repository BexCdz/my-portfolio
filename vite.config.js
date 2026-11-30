import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Two pages: the main site and the "message received" page shown after the contact form
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        thanks: resolve(import.meta.dirname, 'thank-you.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
      },
    },
  },
})
