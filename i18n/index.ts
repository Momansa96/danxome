import type { Langue } from './config';
import { en } from './en';
import { fr } from './fr';
import type { Dictionnaire } from './types';

const DICTIONNAIRES: Record<Langue, Dictionnaire> = { fr, en };

export function dictionnaire(langue: Langue): Dictionnaire {
  return DICTIONNAIRES[langue];
}

export type { Dictionnaire } from './types';
