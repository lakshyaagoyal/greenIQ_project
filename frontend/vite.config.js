import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React framework
          'react-vendor': ['react', 'react-dom', 'react-router', 'react-router-dom'],
          // MUI ecosystem
          'mui-vendor': [
            '@mui/material',
            '@mui/icons-material',
            '@mui/x-date-pickers',
            '@emotion/react',
            '@emotion/styled',
          ],
          // Icon library (large)
          'icon-vendor': ['react-icons'],
          // Data fetching & state
          'query-vendor': ['@tanstack/react-query', '@tanstack/react-query-devtools'],
          // Charting
          'chart-vendor': ['chart.js', 'react-chartjs-2'],
          // Date utilities
          'date-vendor': ['date-fns', 'dayjs'],
        },
      },
    },
    // Increase chunk size warning threshold (mapbox-gl is ~768 KB which is expected)
    chunkSizeWarningLimit: 1000,
  },
  server: {
    proxy: {
      '/v1': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/find-complexity': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
})
