import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'firebase-firestore',
                priority: 30,
                test: /node_modules[\\/](@firebase[\\/]firestore|firebase[\\/]firestore)/,
              },
              {
                name: 'firebase-auth',
                priority: 25,
                test: /node_modules[\\/](@firebase[\\/]auth|firebase[\\/]auth)/,
              },
              {
                name: 'firebase-core',
                priority: 20,
                test: /node_modules[\\/](firebase|@firebase)/,
              },
              {
                name: 'react-vendor',
                priority: 15,
                test: /node_modules[\\/](react|react-dom|scheduler)/,
              },
              {
                name: 'icons',
                priority: 10,
                test: /node_modules[\\/]lucide-react/,
              },
            ],
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: '0.0.0.0',
      port: Number(process.env.PORT) || 3000,
      allowedHosts: true as const,
    },
  };
});
