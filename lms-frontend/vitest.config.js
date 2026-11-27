import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// settings for running tests
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // fake browser for testing
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});