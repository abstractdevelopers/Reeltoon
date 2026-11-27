import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps every asset path relative so the built dist/ can be
// dropped on any static host (or opened from a subfolder) without config.
//
// The hosting proxy serves assets without an Access-Control-Allow-Origin
// header, and the page is loaded from an opaque (origin "null") context.
// `type="module"` scripts are ALWAYS fetched in CORS mode, so they fail there
// and the app renders blank. We therefore emit a classic IIFE bundle and strip
// the `crossorigin` attribute from the generated tags.
function classicBundle() {
  return {
    name: 'classic-bundle',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/\s+crossorigin(?=[\s>])/g, '')
        .replace(/<script type="module"([^>]*)>/g, '<script defer$1>');
    },
  };
}

export default defineConfig({
  plugins: [react(), classicBundle()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    modulePreload: false,
    cssCodeSplit: false,
    target: 'es2018',
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
