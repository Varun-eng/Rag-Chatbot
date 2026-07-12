import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        // Add rewrite if needed
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  // Remove any deprecated optimizeDeps.rollupOptions
  // Use rolldownOptions for future compatibility
  optimizeDeps: {
    // Remove rollupOptions if present
    // Use rolldownOptions instead
    include: ['react', 'react-dom', 'axios', 'react-markdown', 'd3', 'chart.js', 'react-chartjs-2']
  }
})