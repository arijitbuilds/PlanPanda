
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Only define the specific key needed. 
    // Serializing the entire process.env object often causes build failures on Vercel.
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Ensure the build handles the root-level index.tsx correctly
    rollupOptions: {
      input: {
        main: './index.html',
      },
    },
  },
});
