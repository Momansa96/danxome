import { finDeRegne, type FinDeRegne } from './fins';
import { NIVEAUX, NIVEAU_DE_DEPART, NIVEAU_MAX, NIVEAU_MIN, borner, niveauxDeDepart } from './niveaux';
import { tirerCarte, type Regne } from './paquet';
import type { Cote, EtatRegne, Niveau } from './types';

/** Motif stable pour l'alerte : jouer après la fin est un défaut d'appel, pas un cas de jeu. */
export const REGNE_FINI = 'MOTEUR_REGNE_FINI';

export interface Tour {
  etat: EtatRegne;
  /** La fin atteinte par ce choix, ou null si le règne continue. */
  fin: FinDeRegne | null;
}

export interface Depart {
  graine?: number;
  /** Niveaux hérités du prédécesseur. Au premier règne, 50 partout. */
  niveaux?: Record<Niveau, number>;
  /** Marques héritées des règnes précédents. */
  marques?: string[];
}

export const GRAINE_PAR_DEFAUT = 0;

export function etatInitial(regne: Regne, depart: Depart = {}): EtatRegne {
  return {
    regne: regne.id,
    graine: depart.graine ?? GRAINE_PAR_DEFAUT,
    saison: 0,
    niveaux: depart.niveaux ?? niveauxDeDepart(),
    // La Mémoire part au milieu comme les autres : rien ne s'est encore joué qui la
    // charge ou l'allège. Elle ne s'hérite pas, chaque règne répond de la sienne.
    memoire: NIVEAU_DE_DEPART,
    marques: depart.marques ?? [],
    cartesJouees: [],
    choix: [],
  };
}

/**
 * Un pas de jeu : la carte de la saison, le côté choisi, l'état qui en sort.
 *
 * Pure et en temps constant. Le cahier des charges écrit `jouer(etat, choix)` ; le règne
 * s'y ajoute parce que l'état ne porte pas le paquet, et qu'une fonction pure ne peut pas
 * aller le chercher ailleurs.
 */
export function jouer(regne: Regne, etat: EtatRegne, cote: Cote): Tour {
  const dejaFini = finDeRegne(etat.niveaux, etat.saison, regne.saisons);
  if (dejaFini !== null) {
    throw new Error(
      `${REGNE_FINI} : ${regne.id} s'est terminé en « ${dejaFini.fin} » à la saison ${etat.saison}`,
    );
  }

  const { carte, graine } = tirerCarte(regne, etat);
  const choix = cote === 'g' ? carte.gauche : carte.droite;

  const niveaux = { ...etat.niveaux };
  for (const niveau of NIVEAUX) {
    const effet = choix.effets[niveau];
    if (effet !== undefined) {
      niveaux[niveau] = borner(niveaux[niveau] + effet, NIVEAU_MIN, NIVEAU_MAX);
    }
  }

  const effetMemoire = choix.effets.memoire;
  const memoire =
    effetMemoire === undefined
      ? etat.memoire
      : borner(etat.memoire + effetMemoire, NIVEAU_MIN, NIVEAU_MAX);

  // Une marque se pose, elle ne se compte pas : deux cartes qui refusent le tribut ne
  // doivent pas laisser deux fois la même marque derrière elles.
  const marques =
    choix.marque !== undefined && !etat.marques.includes(choix.marque)
      ? [...etat.marques, choix.marque]
      : etat.marques;

  const suivant: EtatRegne = {
    ...etat,
    graine,
    saison: etat.saison + 1,
    niveaux,
    memoire,
    marques,
    cartesJouees: [...etat.cartesJouees, carte.id],
    choix: [...etat.choix, cote],
  };

  return { etat: suivant, fin: finDeRegne(niveaux, suivant.saison, regne.saisons) };
}
