import type { NIVEAUX } from './niveaux';

/** Les cinq niveaux visibles de la jarre. */
export type Niveau = (typeof NIVEAUX)[number];

/** Statut historique d'une carte, montré au joueur sur le verso. */
export type Statut = 'atteste' | 'tradition' | 'invente';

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
  choix: ('g' | 'd')[];
}
