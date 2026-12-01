import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves this repo at https://nathanbland.dev/timed/
export default defineConfig({
  base: '/timed/',
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'timed',
        short_name: 'timed',
        description: 'just a side project',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#4DBA87',
        icons: [
          { src: 'icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
