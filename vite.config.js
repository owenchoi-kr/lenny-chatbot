import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/lenny-chatbot/',
  server: {
    port: 3000,
  },
});
