import type { Dictionnaire } from './types';

// Le sous-titre anglais dépend de la décision D-01 : à confirmer avec le titre.
export const en: Dictionnaire = {
  titre: 'Danxomè',
  sousTitre: 'The Pierced Jar',
  accroche: 'You are not a king. You are the throne. Three centuries, one reign after another.',
  description:
    'A narrative game about the kingdom of Danxomè: play the throne from 1625 to 1900, reign after reign.',
  chantier: 'The game is under construction. Planned release: 2 November 2026.',
  choixLangue: 'Language',
  accueil: {
    commencer: 'Begin the reign',
    reglages: 'Settings',
  },
  jeu: {
    saison: 'season {saison} of {saisons}',
    pause: 'Pause',
    jarre: 'The jar',
    niveauLu: '{niveau}: {valeur} out of 100',
    bougera: 'This choice will move this level',
    niveaux: {
      armee: 'Army',
      greniers: 'Granaries',
      tresor: 'Treasury',
      cour: 'Court',
      ancetres: 'Ancestors',
    },
    consigneGlissement: 'Or swipe the card, left or right.',
    retournerLaCarte: 'Turn the card over: history or legend?',
    fins: {
      accompli: 'Reign fulfilled',
      brise: 'Reign broken',
      deborde: 'Reign overflowed',
    },
    tutoriel: [
      'Swipe the card towards the choice you are making.',
      'Above, the jar: five levels to hold. One running dry ends your reign.',
      'Turn the card over to see whether the scene is attested, traditional or invented.',
    ],
    statuts: {
      atteste: 'Attested',
      tradition: 'Tradition',
      invente: 'Invented',
    },
    toutInvente: 'These scenes are invented for the demonstration. The game makes no historical claim yet.',
  },
  reglages: {
    titre: 'Settings',
    retour: 'Back to home',
    effacer: 'Erase my game',
    efface: 'Game erased.',
    avertissement:
      'Your game in progress will be lost. Nothing is sent anywhere: it all stays on this device.',
  },
  polices: {
    titre: 'Font test',
    intro: 'The two words below must carry their accents right on the letter, with no offset.',
    interface: 'Interface font',
    recit: 'Narrative font',
    phrase: '“The envoys from Oyo are waiting for this year’s tribute.”',
    consigne: 'Check on an Android phone and on an iPhone before signing off the typography.',
  },
};
