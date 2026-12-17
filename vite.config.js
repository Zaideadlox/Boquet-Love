import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        envelope: resolve(__dirname, 'envelope.html'),
        lilies: resolve(__dirname, 'lilies.html'),
        memories: resolve(__dirname, 'memories.html'),
        planDate: resolve(__dirname, 'plan-date.html'),
        qrFlower: resolve(__dirname, 'qr-flower.html'),
        surprise: resolve(__dirname, 'surprise.html'),
      },
    },
  },
});
