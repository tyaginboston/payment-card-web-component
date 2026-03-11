import { defineConfig } from 'vite';

// Vite config for GitHub Pages deployment
// This builds the demo site (index.html) instead of the library
export default defineConfig({
  base: '/payment-card-web-component/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  }
});
