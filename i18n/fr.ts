import type { Dictionnaire } from './types';

export const fr: Dictionnaire = {
  titre: 'Danxomè',
  sousTitre: 'La Jarre percée',
  accroche: "Tu n'es pas un roi. Tu es le trône. Trois siècles, un règne après l'autre.",
  description:
    "Un jeu narratif sur le royaume du Danxomè : incarne le trône de 1625 à 1900, règne après règne.",
  chantier: 'Le jeu est en construction. Sortie prévue le 2 novembre 2026.',
  choixLangue: 'Langue',
  jeu: {
    saison: 'saison {saison} sur {saisons}',
    pause: 'Pause',
    jarre: 'La jarre',
    niveauLu: '{niveau} : {valeur} sur 100',
    bougera: 'Ce choix fera bouger ce niveau',
    niveaux: {
      armee: 'Armée',
      greniers: 'Greniers',
      tresor: 'Trésor',
      cour: 'Cour',
      ancetres: 'Ancêtres',
    },
    consigneGlissement: 'Ou fais glisser la carte, à gauche ou à droite.',
    retournerLaCarte: 'Retourner la carte : histoire ou légende ?',
    fins: {
      accompli: 'Règne accompli',
      brise: 'Règne brisé',
      deborde: 'Règne débordé',
    },
  },
  polices: {
    titre: 'Test des polices',
    intro: 'Les deux mots ci-dessous doivent porter leurs accents bien posés sur la lettre, sans décalage.',
    interface: "Police d'interface",
    recit: 'Police de récit',
    phrase: "« Les envoyés d'Oyo attendent le tribut de l'année. »",
    consigne: 'À vérifier sur un Android et sur un iPhone avant de valider la typographie.',
  },
};
