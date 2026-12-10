import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Duas páginas independentes: a versão atual (2.0) em "/" e a versão 1.0 em "/v1/".
// Cada uma carrega só o próprio CSS, então os estilos globais de uma não vazam na outra.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        v1: resolve(__dirname, 'v1/index.html'),
      },
    },
  },
})
