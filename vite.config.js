import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    // An explicit floor stops the toolchain shipping helpers for syntax every browser
    // here has had for years.
    target: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    rollupOptions: {
      output: {
        // Framework code is hashed apart from the pages, so a copy edit does not re-download React.
        // The icon set stays out: it is tree-shaken per route, and here it would bloat the first-screen chunk.
        manualChunks: (id) => (id.includes('node_modules/react') ? 'framework' : undefined),
      },
    },
  },
});
