/**
 * Le contrat commun à tous les glyphes.
 *
 * Un glyphe est muet par défaut : dans une carte, c'est le texte du conseiller qui porte
 * le sens, et faire annoncer « poisson » par-dessus ne ferait que doubler la lecture.
 * `titre` le rend audible quand il porte seul l'information — sur le mur du palais, par
 * exemple, où le bas-relief est tout ce qu'il y a à lire.
 */
export interface ProprietesDeGlyphe {
  className?: string;
  /** Donné, le glyphe devient une image nommée ; absent, il est décoratif. */
  titre?: string;
}

/** Tous les glyphes partagent ce cadre : sans quoi ils ne s'alignent pas entre eux. */
export const CADRE = '0 0 120 120';
