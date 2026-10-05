import { NIVEAUX, NIVEAU_MAX, NIVEAU_MIN } from './niveaux';
import type { Niveau } from './types';

/** Les trois fins du cahier des charges, section 5. Chacune compose un bas-relief différent. */
export type Fin = 'accompli' | 'brise' | 'deborde';

export interface FinDeRegne {
  fin: Fin;
  /** Le niveau qui a mis fin au règne. Absent pour un règne accompli. */
  niveau?: Niveau;
}

/**
 * Rend la fin atteinte, ou null si le règne continue.
 *
 * Deux arbitrages que le cahier ne tranche pas explicitement, et dont dépend le
 * bas-relief :
 *
 * - Quand la dernière carte vide un niveau, les deux conditions sont vraies. Le niveau
 *   tombé l'emporte, parce que c'est lui qui raconte la fin : un règne accompli de
 *   justesse n'est pas un règne brisé, et les deux compositions diffèrent.
 * - Quand deux niveaux tombent sur la même carte, c'est le premier dans l'ordre de la
 *   jarre qui est retenu. Il faut un ordre stable, sinon le même règne rejoué par le
 *   même code donnerait deux bas-reliefs.
 *
 * La Mémoire n'apparaît pas ici : elle ne met jamais fin à un règne.
 */
export function finDeRegne(
  niveaux: Record<Niveau, number>,
  saison: number,
  saisons: number,
): FinDeRegne | null {
  for (const niveau of NIVEAUX) {
    const valeur = niveaux[niveau];
    if (valeur <= NIVEAU_MIN) return { fin: 'brise', niveau };
    if (valeur >= NIVEAU_MAX) return { fin: 'deborde', niveau };
  }
  return saison >= saisons ? { fin: 'accompli' } : null;
}
