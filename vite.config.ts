import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
                return 'vendor-react';
              }
              if (id.includes('node_modules/gsap')) {
                return 'vendor-gsap';
              }
              if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
                return 'vendor-motion';
              }
              if (id.includes('node_modules/lenis')) {
                return 'vendor-lenis';
              }
            },
          },
        },
      },
}));
