import localFont from 'next/font/local';

/**
 * Les deux familles du jeu, servies avec le site et jamais depuis un service tiers.
 *
 * Ce sont des versions réduites et renommées de deux polices de SIL : voir
 * `app/polices/PROVENANCE.md` pour ce qui a été modifié et pourquoi le nom change.
 * L'enjeu de l'hébergement est décrit dans `docs/POLICES.md` : un service qui découpe
 * une police par plages de caractères peut faire arriver la lettre ɛ et son accent de
 * deux fichiers différents, et l'accent se pose alors mal.
 *
 * `display: 'swap'` affiche le texte tout de suite dans la police de repli : sur un
 * téléphone d'entrée de gamme en 3G, attendre la police reviendrait à retarder le
 * contenu principal, que la section 10 du cahier veut sous 2,5 secondes.
 */
export const policeInterface = localFont({
  src: [
    { path: './polices/danxome-sans-400.woff2', weight: '400', style: 'normal' },
    { path: './polices/danxome-sans-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--danxome-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const policeRecit = localFont({
  src: [
    { path: './polices/danxome-serif-400.woff2', weight: '400', style: 'normal' },
    { path: './polices/danxome-serif-400i.woff2', weight: '400', style: 'italic' },
    { path: './polices/danxome-serif-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--danxome-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

/** À poser sur `<html>` : c'est ce qui rend les deux variables CSS disponibles. */
export const classeDesPolices = `${policeInterface.variable} ${policeRecit.variable}`;
