import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' = relative asset paths, so the same build works on Docker/nginx (/) and GitHub Pages (/<repo>/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
