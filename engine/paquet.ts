import { tirerEntier } from './hasard';
import type { Carte, EtatRegne } from './types';

/**
 * Motif stable, greppable, pour l'alerte : un paquet épuisé est une erreur de contenu,
 * pas un cas de jeu. Le validateur du contenu doit l'empêcher en amont.
 */
export const PAQUET_VIDE = 'MOTEUR_PAQUET_VIDE';

/** Un règne tel que le moteur le voit : ses cartes et sa durée, rien de l'habillage. */
export interface Regne {
  id: string;
  saisons: number;
  cartes: Carte[];
}

export interface Tirage {
  carte: Carte;
  /** Graine après le tirage. Inchangée quand la carte était imposée par la saison. */
  graine: number;
}

/** Une carte apparaît si toutes ses marques requises sont posées et aucune exclue ne l'est. */
export function eligible(carte: Carte, marques: string[]): boolean {
  const requiert = carte.requiert ?? [];
  const exclut = carte.exclut ?? [];
  return (
    requiert.every((marque) => marques.includes(marque)) &&
    !exclut.some((marque) => marques.includes(marque))
  );
}

/**
 * La carte de la saison en cours.
 *
 * Une carte d'histoire tombe à sa saison fixe et ne consomme pas de hasard : c'est ce qui
 * garde l'ordre des faits. Si elle est écartée par les marques, la saison se joue avec une
 * carte de cour et la carte d'histoire ne revient pas — elle aurait rompu l'ordre.
 *
 * Le tirage ne remet pas les cartes dans le paquet : une carte déjà jouée ne ressort pas.
 */
export function tirerCarte(regne: Regne, etat: EtatRegne): Tirage {
  const jouees = new Set(etat.cartesJouees);

  const imposee = regne.cartes.find(
    (carte) =>
      carte.type === 'histoire' &&
      carte.saison === etat.saison &&
      !jouees.has(carte.id) &&
      eligible(carte, etat.marques),
  );
  if (imposee !== undefined) return { carte: imposee, graine: etat.graine };

  const candidates = regne.cartes.filter(
    (carte) => carte.type === 'cour' && !jouees.has(carte.id) && eligible(carte, etat.marques),
  );
  if (candidates.length === 0) {
    throw new Error(
      `${PAQUET_VIDE} : règne ${regne.id}, saison ${etat.saison}, ${jouees.size} cartes déjà jouées`,
    );
  }

  const tirage = tirerEntier(etat.graine, candidates.length);
  const carte = candidates[tirage.valeur];
  // tirerEntier rend un entier dans [0, length) : l'index existe toujours. Ce contrôle
  // satisfait noUncheckedIndexedAccess, il ne couvre aucun cas de jeu.
  if (carte === undefined) {
    throw new Error(`${PAQUET_VIDE} : index ${tirage.valeur} hors d'un paquet de ${candidates.length}`);
  }
  return { carte, graine: tirage.etat };
}
