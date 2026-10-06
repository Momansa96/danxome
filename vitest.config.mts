// Extension .mts et non .ts : sans elle, Vite charge ce fichier comme du CommonJS
// alors qu'il est écrit en ESM, et avertit à chaque `npm run test`. Le futur
// chargeur natif de Vite se fie à l'extension, pas à une heuristique.
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },
  test: {
    environment: 'node',
    include: [
      'app/**/*.test.tsx',
      'engine/**/*.test.ts',
      'i18n/**/*.test.ts',
      'scripts/**/*.test.ts',
      'content/**/*.test.ts',
      'components/**/*.test.tsx',
      'storage/**/*.test.ts',
      'glyphs/**/*.test.ts',
      'theme/**/*.test.ts',
      'tests/**/*.test.ts',
    ],
  },
});
