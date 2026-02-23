import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(), // Enables React Fast Refresh (HMR) out of the box
  ],

  resolve: {
    alias: {
      // @ maps to src/ — use: import Foo from '@/themes/ekomart/...'
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    port: 3000,      // Same port as CRA for familiarity
    open: true,      // Auto-open browser on `npm run dev`
    strictPort: false,
  },

  preview: {
    port: 4173,
  },

  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        // Split vendor chunk for better caching
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
