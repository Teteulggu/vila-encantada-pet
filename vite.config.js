import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' pra funcionar em página de projeto do GitHub Pages (/vila-encantada-pet/)
// e também em domínio próprio na raiz, sem mexer em nada.
export default defineConfig({
  base: './',
  plugins: [react()],
})
