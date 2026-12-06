import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  // Videos are never inlined into the JS bundle
  build: { assetsInlineLimit: 0 },
})
