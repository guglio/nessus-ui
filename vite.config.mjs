import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Served from https://guglio.github.io/nessus-ui/
  base: '/nessus-ui/',
  plugins: [react()],
  // Material-UI v1 (via jss) references Node's `global`, which webpack used to shim.
  define: {
    global: 'globalThis',
  },
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
  },
});
