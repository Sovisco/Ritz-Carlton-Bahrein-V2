import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Increase chunk size warning limit because we have base64 images in JSX
    chunkSizeWarningLimit: 2000,
  },
})
