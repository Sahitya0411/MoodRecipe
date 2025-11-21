import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/recipe2-api': {
        target: 'http://192.168.1.92:3031',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path
      }
    }
  }
})
