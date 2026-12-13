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
    outDir: '../assets/disabled-submit',
    emptyOutDir: false,
    rollupOptions: {
      input: './disabled-submit.html',
      output: {
        entryFileNames: 'disabled-submit.js',
        assetFileNames: 'disabled-submit.[ext]',
      },
    },
  },
})
