/**
 * Cartes de fabrication, pour les tests du moteur seulement.
 *
 * Aucun code de l'application n'importe ce fichier : le contenu réel vit dans
 * content/, validé par son schéma. Ces cartes servent à éprouver le moteur sans
 * dépendre d'une fiche de bible, qui n'existe pas encore.
 */
import type { Carte, Choix, Niveau } from './types';

type Effets = Partial<Record<Niveau | 'memoire', number>>;

export function choix(libelle: string, effets: Effets = {}, marque?: string): Choix {
  return marque === undefined ? { libelle, effets } : { libelle, effets, marque };
}

/** Une carte d'histoire, qui tombe à une saison fixe. */
export function histoire(id: string, saison: number, options: Partial<Carte> = {}): Carte {
  return carte({ id, type: 'histoire', saison, ...options });
}

/** Une carte de cour, tirée au hasard. */
export function cour(id: string, options: Partial<Carte> = {}): Carte {
  return carte({ id, type: 'cour', ...options });
}

function carte(options: Partial<Carte> & { id: string }): Carte {
  return {
    regne: 'essai',
    type: 'cour',
    conseiller: 'Le Migan',
    texte: 'Texte de fabrication.',
    gauche: choix('Gauche'),
    droite: choix('Droite'),
    verso: { statut: 'invente', texte: 'Carte de fabrication.' },
    ...options,
  };
}
