import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/Site-para-adocao-de-animais/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
