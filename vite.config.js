import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Config de Vite + Vitest. El entorno jsdom permite probar componentes React.
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
