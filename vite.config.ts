import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base must match the GitHub repo name for GitHub Pages project sites
export default defineConfig({
  base: '/relationship-wrapped/',
  plugins: [react(), tailwindcss()],
})
