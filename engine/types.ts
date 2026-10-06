import type { NIVEAUX } from './niveaux';

/** Les cinq niveaux visibles de la jarre. */
export type Niveau = (typeof NIVEAUX)[number];

/** Statut historique d'une carte, montré au joueur sur le verso. */
export type Statut = 'atteste' | 'tradition' | 'invente';

/** Le côté vers lequel la carte a été glissée. Un bit par saison dans le code de rejeu. */
export type Cote = 'g' | 'd';

export interface Choix {
  libelle: string;
  /** Variation par niveau, par pas de 5, 10, 15 ou 20. « memoire » est le niveau invisible. */
  effets: Partial<Record<Niveau | 'memoire', number>>;
  /** Marque posée par ce choix, lue par les cartes et les règnes suivants. */
  marque?: string;
}

export interface Carte {
  id: string;
  regne: string;
  type: 'histoire' | 'cour';
  /** Saison fixe d'une carte d'histoire. Absent pour une carte de cour. */
  saison?: number;
  conseiller: string;
  texte: string;
  /** Nom du glyphe montré dans la niche. Absent, la niche reste nue. */
  glyphe?: string;
  requiert?: string[];
  exclut?: string[];
  gauche: Choix;
  droite: Choix;
  verso: {
    statut: Statut;
    texte: string;
    /** Identifiant d'une entrée de bible. Obligatoire si le statut n'est pas « invente ». */
    source?: string;
  };
}

export interface EtatRegne {
  regne: string;
  /** État du hasard reproductible : il avance à chaque tirage. */
  graine: number;
  saison: number;
  niveaux: Record<Niveau, number>;
  memoire: number;
  marques: string[];
  /**
   * Cartes déjà servies, pour qu'aucune ne ressorte du paquet.
   *
   * Dérivable de la graine et de la suite des choix, et c'est ainsi qu'elle est
   * reconstruite au rejeu : le code de partage ne la transporte pas. Elle est tenue dans
   * l'état parce que `jouer` doit rester un pas en temps constant — la simulation en
   * demande dix mille parties par règne.
   */
  cartesJouees: string[];
  choix: Cote[];
}
