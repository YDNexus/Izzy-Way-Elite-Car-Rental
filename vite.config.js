import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base must match the GitHub Pages URL path:
// https://ydnexus.github.io/Izzy-Way-Elite-Car-Rental/
// If you later serve from a custom domain (or user/org root site), set base to '/'.
export default defineConfig({
  base: '/Izzy-Way-Elite-Car-Rental/',
  plugins: [react(), tailwindcss()],
})
