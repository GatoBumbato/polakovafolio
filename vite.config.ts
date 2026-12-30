import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative URLs, so the build also works when it is not served from the domain root.
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Every stylesheet can write `@use 'media'`, however deep its folder is.
  css: {
    preprocessorOptions: { scss: { loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))] } },
  },
  build: {
    // Videos and screenshots are fetched on demand; only the 16 px previews are inlined (see src/lib/media.ts).
    assetsInlineLimit: 0,
  },
});
