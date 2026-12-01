import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves this repo at https://nathanbland.dev/timed/
export default defineConfig({
  base: '/timed/',
  plugins: [vue()]
})
