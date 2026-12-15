import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { materialsBridgePlugin } from './vite-plugin-materials';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    materialsBridgePlugin(path.resolve(__dirname, '..')),
  ],
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('/src/data/originalSlides')) {
            return 'data-slides';
          }
          if (id.includes('/src/data/liveCode')) {
            return 'data-livecode';
          }
          if (id.includes('/src/data/leetcodeBank')) {
            return 'data-leetcode';
          }
          if (id.includes('/src/data/mikePublicIndex')) {
            return 'data-archive';
          }
          if (id.includes('/src/data/enTranslations') || id.includes('/src/data/campusCsci')) {
            return 'data-curriculum';
          }
          return undefined;
        },
      },
    },
  },
});
