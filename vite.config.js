import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps the build working on GitHub Pages (any repo name), Netlify and Vercel.
export default defineConfig({
  plugins: [react()],
  base: './',
})
