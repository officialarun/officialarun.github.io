import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative paths so the build works on any host, including a sub-folder.
  base: './',
  plugins: [react()],
})
