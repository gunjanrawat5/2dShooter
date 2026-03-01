import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    open: true,
    allowedHosts: ['piniest-ean-pseudobrotherly.ngrok-free.dev'],
    proxy: {
      '/ws': {
        target: 'ws://localhost:8081',
        ws: true,
        changeOrigin: true
      }
    }
  }
})
