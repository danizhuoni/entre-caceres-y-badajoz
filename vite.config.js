import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite servir /dist desde cualquier subcarpeta o abrirlo en un hosting estático.
export default defineConfig({
  plugins: [react()],
  base: './',
});
