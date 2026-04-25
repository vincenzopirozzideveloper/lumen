import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: [
      'lumen.dev-vp.sagres.dom',
      '.dev-vp.sagres.dom',
      'localhost',
    ],
    watch: { usePolling: true },
  },
})
