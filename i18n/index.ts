import type { Langue } from './config';
import { en } from './en';
import { fr } from './fr';
import type { Dictionnaire } from './types';

const DICTIONNAIRES: Record<Langue, Dictionnaire> = { fr, en };

export function dictionnaire(langue: Langue): Dictionnaire {
  return DICTIONNAIRES[langue];
}

/**
 * Remplit les accolades d'un modèle de phrase : « saison {saison} sur {saisons} ».
 *
 * Les textes d'interface vivent dans i18n/, jamais en dur dans un composant, et une
 * phrase à trou ne se recompose pas par concaténation : l'ordre des mots change d'une
 * langue à l'autre.
 */
export function remplir(modele: string, valeurs: Record<string, string | number>): string {
  return modele.replace(/\{(\w+)\}/g, (entier, cle: string) =>
    cle in valeurs ? String(valeurs[cle]) : entier,
  );
}

export type { Dictionnaire } from './types';
