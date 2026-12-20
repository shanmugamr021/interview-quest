import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/; the Claude page build (VITE_TARGET=claude) uses relative paths.
  base: process.env.VITE_TARGET === 'claude' ? './' : '/interview-quest/',
  plugins: [react()],
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
})
