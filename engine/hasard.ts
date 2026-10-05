/**
 * Hasard reproductible (algorithme mulberry32).
 *
 * Le moteur n'utilise jamais Math.random ni l'horloge : la même graine doit
 * redonner la même partie, sinon ni la simulation ni le code de rejeu ne tiennent.
 * L'état du hasard est une simple valeur, rangée dans l'état du règne, et chaque
 * tirage rend le nouvel état au lieu de le cacher dans une fermeture.
 */
export interface Tirage {
  /** Nombre dans [0, 1). */
  valeur: number;
  /** État à passer au tirage suivant. */
  etat: number;
}

export function tirer(etat: number): Tirage {
  const suivant = (etat + 0x6d2b79f5) >>> 0;
  let t = suivant;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { valeur: ((t ^ (t >>> 14)) >>> 0) / 4294967296, etat: suivant };
}

/** Entier dans [0, max). */
export function tirerEntier(etat: number, max: number): Tirage {
  if (!Number.isInteger(max) || max <= 0) {
    throw new RangeError(`max doit être un entier positif, reçu ${max}`);
  }
  const tirage = tirer(etat);
  return { valeur: Math.floor(tirage.valeur * max), etat: tirage.etat };
}
