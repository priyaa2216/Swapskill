import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // This line is essential for Vite to understand and bundle your React JSX code
  plugins: [react()],
  // No explicit PostCSS config needed here, as it finds postcss.config.js automatically
});
