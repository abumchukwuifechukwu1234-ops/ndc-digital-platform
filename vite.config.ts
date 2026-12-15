import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/ndc-digital-platform/',
  plugins: [react()],
});