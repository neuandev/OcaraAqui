import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // O nome do repositório é usado como caminho-base no GitHub Pages.
  base: '/OcaraAqui/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
