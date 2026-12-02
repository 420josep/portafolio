/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  /*
   * GitHub project pages are served from /<repo>/, so the asset prefix comes
   * from the environment. It stays '/' for a custom domain or any other host.
   */
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    /*
     * The default `threads` pool cannot run a test in this environment: even an
     * empty suite dies with "Cannot read properties of undefined (reading
     * 'config')". `vmThreads` keeps per-file isolation and creates the jsdom
     * environment once per worker, which the page tests need anyway.
     */
    pool: 'vmThreads',
    coverage: {
      provider: 'v8',
      /*
       * The tests drive the real pages, so they exercise the data layer and the
       * experience engine through them. Coverage covers what they reach.
       */
      include: [
        'src/data/**/*.ts',
        'src/utils/**/*.ts',
        'src/components/**/*.tsx',
        'src/pages/**/*.tsx',
      ],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**'],
    },
  },
});
