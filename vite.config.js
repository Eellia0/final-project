import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve('index.html'),
        quizzes: resolve('quizzes.html'),
        quiz: resolve('quiz.html'),
      },
    },
  },
  optimizeDeps: {
    include: ['idb', 'nanoid', 'zod'],
  },
});
