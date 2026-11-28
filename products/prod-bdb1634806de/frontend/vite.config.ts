/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:8000'
    }
  },
  test: {
    // e2e/ and tests/e2e/ are Playwright specs (`npm run e2e`); vitest cannot run them.
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**', 'tests/e2e/**']
  }
});
