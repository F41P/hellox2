import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/helox2/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
