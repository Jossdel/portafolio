import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: el sitio funciona en GitHub Pages desde un subdirectorio
  // (https://jossdel.github.io/portafolio/) sin depender del nombre del repo.
  base: './'
})
