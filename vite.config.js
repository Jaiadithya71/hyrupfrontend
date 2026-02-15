import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Forced restart
export default defineConfig({
  plugins: [react()],
})
