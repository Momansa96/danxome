/** Tous les textes d'interface. Chaque langue doit remplir la même forme. */
export interface Dictionnaire {
  titre: string;
  sousTitre: string;
  accroche: string;
  description: string;
  chantier: string;
  choixLangue: string;
  polices: {
    titre: string;
    intro: string;
    interface: string;
    recit: string;
    phrase: string;
    consigne: string;
  };
}
