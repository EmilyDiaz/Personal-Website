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
    outDir: '../assets/enabled-submit',
    emptyOutDir: false,
    rollupOptions: {
      input: './enabled-submit.html',
      output: {
        entryFileNames: 'enabled-submit.js',
        assetFileNames: 'enabled-submit.[ext]',
      },
    },
  },
})
