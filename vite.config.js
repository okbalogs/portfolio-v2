import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Fixed at build time so the prerendered HTML and the hydrated app always
  // show the same year (new Date() in the browser would not match the build).
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
