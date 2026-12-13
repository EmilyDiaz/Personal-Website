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
    outDir: '../assets/multiselect',
    emptyOutDir: false,
    rollupOptions: {
      input: './multiselect.html',
      output: {
        entryFileNames: 'multiselect.js',
        assetFileNames: 'multiselect.[ext]',
      },
    },
  },
})
