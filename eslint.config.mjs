import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // `.claude/**` : un worktree créé dans le dépôt y porte son propre .next, et les
  // motifs ci-dessus ne valent qu'à la racine. Sans cette ligne, lancer une session de
  // travail parallèle fait échouer le lint sur du code compilé qui n'est pas le nôtre.
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'docs/**', '.claude/**']),
]);
