import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    open: true,
  },
  preview: {
    port: 4173,
    open: true,
    cors: false,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
