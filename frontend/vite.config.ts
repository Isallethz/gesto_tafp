import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,       // Permite que Docker exponga la web
    strictPort: true, // Asegura que use el puerto 5173
    port: 5173,
    watch: {
      usePolling: true, // <--- ¡ESTA ES LA CLAVE! Activa la vigilancia en vivo en Windows
    }
  }
})