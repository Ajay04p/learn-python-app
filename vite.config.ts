import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/learn-python-app/',
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    exclude: ['pyodide'],
  },
})
