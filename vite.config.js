import { defineConfig } from 'vite';
import { resolve } from 'path';

// Vite config for library build
export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'PaymentCardInput',
      formats: ['es', 'umd'],
      fileName: (format) => `payment-card.${format === 'es' ? 'js' : 'umd.js'}`
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {}
      }
    }
  }
});
