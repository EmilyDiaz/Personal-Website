import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { stripUswdsAssets } from './vite.strip-uswds-assets.js'

export default defineConfig({
  base: './',
  publicDir: false,
  css: {
    postcss: {
      plugins: [stripUswdsAssets],
    },
  },
  plugins: [react()],
  build: {
    cssMinify: false,
    outDir: '../assets/powerapp',
    emptyOutDir: false,
    rollupOptions: {
      input: './powerapp.html',
      output: {
        entryFileNames: 'powerapp.js',
        assetFileNames: 'powerapp.[ext]',
      },
    },
  },
})
