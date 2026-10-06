/** Tous les textes d'interface. Chaque langue doit remplir la même forme. */
export interface Dictionnaire {
  titre: string;
  sousTitre: string;
  accroche: string;
  description: string;
  chantier: string;
  choixLangue: string;
  accueil: {
    commencer: string;
    reglages: string;
  };
  jeu: {
    /** « saison {saison} sur {saisons} ». Les accolades sont remplacées à l'affichage. */
    saison: string;
    pause: string;
    jarre: string;
    /** « {niveau} : {valeur} sur 100 », pour le lecteur d'écran. */
    niveauLu: string;
    bougera: string;
    niveaux: {
      armee: string;
      greniers: string;
      tresor: string;
      cour: string;
      ancetres: string;
    };
    consigneGlissement: string;
    retournerLaCarte: string;
    fins: {
      accompli: string;
      brise: string;
      deborde: string;
    };
    /** Les trois indices des trois premières saisons (cahier des charges, section 6). */
    tutoriel: [string, string, string];
    /** Montré tant qu'aucune carte du règne n'affirme quoi que ce soit d'historique. */
    /** Les trois mots du verso. Toujours écrits : la couleur seule ne dit rien. */
    statuts: {
      atteste: string;
      tradition: string;
      invente: string;
    };
    toutInvente: string;
  };
  reglages: {
    titre: string;
    /** Retour vers l'accueil : sans lui, les réglages sont une impasse. */
    retour: string;
    effacer: string;
    efface: string;
    avertissement: string;
  };
  polices: {
    titre: string;
    intro: string;
    interface: string;
    recit: string;
    phrase: string;
    consigne: string;
  };
}
