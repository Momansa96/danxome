import type { Niveau } from './types';

export const NIVEAUX = ['armee', 'greniers', 'tresor', 'cour', 'ancetres'] as const;

export const NIVEAU_MIN = 0;
export const NIVEAU_MAX = 100;
export const NIVEAU_DE_DEPART = 50;

/** Bornes de l'héritage : un successeur ne démarre jamais condamné. */
export const HERITAGE_MIN = 30;
export const HERITAGE_MAX = 70;

export function borner(valeur: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valeur));
}

/** Les niveaux du tout premier règne. */
export function niveauxDeDepart(): Record<Niveau, number> {
  return {
    armee: NIVEAU_DE_DEPART,
    greniers: NIVEAU_DE_DEPART,
    tresor: NIVEAU_DE_DEPART,
    cour: NIVEAU_DE_DEPART,
    ancetres: NIVEAU_DE_DEPART,
  };
}

/**
 * Héritage (cahier des charges, section 5) : chaque niveau du successeur démarre
 * à mi-chemin entre 50 et la valeur finale du prédécesseur, borné entre 30 et 70.
 */
export function heriter(niveauxFinaux: Record<Niveau, number>): Record<Niveau, number> {
  const suivant = niveauxDeDepart();
  for (const niveau of NIVEAUX) {
    const milieu = Math.round((NIVEAU_DE_DEPART + niveauxFinaux[niveau]) / 2);
    suivant[niveau] = borner(milieu, HERITAGE_MIN, HERITAGE_MAX);
  }
  return suivant;
}
