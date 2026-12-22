import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Sitio de varias páginas: cada HTML es su propia entrada de React,
// así se conservan las mismas direcciones que antes (dia.html, privacidad.html, terminos.html).
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    // "assets" ya lo usan las imágenes de public/, los archivos generados van aparte
    assetsDir: 'static',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dia: resolve(__dirname, 'dia.html'),
        privacidad: resolve(__dirname, 'privacidad.html'),
        terminos: resolve(__dirname, 'terminos.html'),
        preguntas: resolve(__dirname, 'preguntas.html'),
        planes: resolve(__dirname, 'planes.html'),
        contacto: resolve(__dirname, 'contacto.html'),
        historias: resolve(__dirname, 'historias.html'),
        promo: resolve(__dirname, 'promo.html'),
      },
    },
  },
})
