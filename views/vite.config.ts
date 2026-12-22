import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const srcDir = (dir: string) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url));

export default defineConfig({
  // React 16.13 doesn't support the automatic JSX runtime
  plugins: [react({ jsxRuntime: 'classic' })],
  resolve: {
    // Absolute imports from src/, matching paths in tsconfig.json
    alias: ['app', 'components', 'routes', 'utils'].map((dir) => ({
      find: new RegExp(`^${dir}(?=/|$)`),
      replacement: srcDir(dir),
    })),
  },
  server: { port: 3000, open: true },
  // Firebase Hosting serves views/build (see firebase.json)
  build: { outDir: 'build' },
});
