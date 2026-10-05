import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },
  test: {
    environment: 'node',
    include: [
      'engine/**/*.test.ts',
      'i18n/**/*.test.ts',
      'scripts/**/*.test.ts',
      'content/**/*.test.ts',
      'components/**/*.test.tsx',
      'storage/**/*.test.ts',
      'tests/**/*.test.ts',
    ],
  },
});
