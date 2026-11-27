import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/yunnan-trip/',
  server: {
    port: 5847,
    host: true,
  },
})
