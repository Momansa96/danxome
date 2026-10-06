/**
 * Règne de démonstration, pour voir et éprouver l'écran de jeu avant que le contenu
 * réel n'existe.
 *
 * Ces six cartes sont des scènes de cour **inventées** : leur statut est `invente`, leur
 * verso le dit au joueur, et aucune n'affirme un fait historique. Elles ne dépendent donc
 * d'aucune entrée de bible, ce qui permet à l'écran d'avancer sans attendre la
 * chronologie de l'ouvrage de référence.
 *
 * Le paquet français de Houégbadja existe depuis le 6 octobre et a pris sa place : ces
 * scènes ne servent plus qu'à l'anglais, qui n'a pas encore ses cartes. Servir le paquet
 * français à un joueur anglophone serait pire — il y lirait une langue qu'il n'a pas
 * choisie, et le jeu lui affirmerait en prime des faits dans un texte que personne n'a
 * relu. Ce fichier disparaît avec la traduction, au lot 14.
 */
import type { Regne } from '@/engine/paquet';
import type { Carte } from '@/engine/types';
import type { Langue } from '@/i18n/config';

const SAISONS = 6;

const FR: Carte[] = [
  {
    id: 'demonstration/greniers',
    glyphe: 'Greniers',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'Le Migan, premier ministre',
    texte: 'Les greniers du nord sont pleins. En verser une part à la cour, ou les garder scellés jusqu’aux pluies ?',
    gauche: { libelle: 'Verser à la cour', effets: { cour: 10, greniers: -10 } },
    droite: { libelle: 'Garder scellés', effets: { greniers: 5, cour: -5 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
  {
    id: 'demonstration/rumeur',
    glyphe: 'Cour',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'La Kpojito, mère du roi',
    texte: 'Une rumeur dit qu’un conseiller parle en ton nom sans ton accord.',
    gauche: { libelle: 'L’écarter de la cour', effets: { cour: -5, ancetres: 5 } },
    droite: { libelle: 'Le laisser faire', effets: { cour: 10, ancetres: -10 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
  {
    id: 'demonstration/recrues',
    glyphe: 'Armee',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'Le Gaou, chef de guerre',
    texte: 'Les jeunes recrues réclament des armes neuves avant la saison sèche.',
    gauche: { libelle: 'Armer les recrues', effets: { armee: 15, tresor: -10 } },
    droite: { libelle: 'Attendre un an', effets: { armee: -5, tresor: 5 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
  {
    id: 'demonstration/libation',
    glyphe: 'Ancetres',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'Le gardien des tombes',
    texte: 'Les ancêtres n’ont pas reçu de libation depuis trois lunes.',
    gauche: { libelle: 'Faire la libation', effets: { ancetres: 10, tresor: -5 } },
    droite: { libelle: 'Remettre à plus tard', effets: { ancetres: -10 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
  {
    id: 'demonstration/sel',
    glyphe: 'Tresor',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'Le Yovogan, maître du port',
    texte: 'Un marchand propose du sel contre le droit de passer sans être fouillé.',
    gauche: { libelle: 'Accepter l’échange', effets: { tresor: 10, cour: -5 } },
    droite: { libelle: 'Refuser', effets: { tresor: -5, ancetres: 5 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
  {
    id: 'demonstration/puits',
    glyphe: 'Source',
    regne: 'demonstration',
    type: 'cour',
    conseiller: 'Le Migan, premier ministre',
    texte: 'Deux villages se disputent un puits. Chacun attend que le trône tranche.',
    gauche: { libelle: 'Trancher pour l’aîné', effets: { cour: 5, greniers: -5 } },
    droite: { libelle: 'Partager le puits', effets: { cour: -5, greniers: 10 } },
    verso: { statut: 'invente', texte: 'Scène de cour inventée. Aucun fait daté ne lui correspond.' },
  },
];

const EN: Carte[] = [
  {
    ...(FR[0] as Carte),
    conseiller: 'The Migan, first minister',
    texte: 'The northern granaries are full. Release a share to the court, or keep them sealed until the rains?',
    gauche: { libelle: 'Release to the court', effets: { cour: 10, greniers: -10 } },
    droite: { libelle: 'Keep them sealed', effets: { greniers: 5, cour: -5 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
  {
    ...(FR[1] as Carte),
    conseiller: 'The Kpojito, king’s mother',
    texte: 'Word has it that an adviser speaks in your name without your consent.',
    gauche: { libelle: 'Remove him', effets: { cour: -5, ancetres: 5 } },
    droite: { libelle: 'Let him be', effets: { cour: 10, ancetres: -10 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
  {
    ...(FR[2] as Carte),
    conseiller: 'The Gaou, war chief',
    texte: 'The young recruits are asking for new weapons before the dry season.',
    gauche: { libelle: 'Arm the recruits', effets: { armee: 15, tresor: -10 } },
    droite: { libelle: 'Wait a year', effets: { armee: -5, tresor: 5 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
  {
    ...(FR[3] as Carte),
    conseiller: 'The keeper of the tombs',
    texte: 'The ancestors have had no libation for three moons.',
    gauche: { libelle: 'Pour the libation', effets: { ancetres: 10, tresor: -5 } },
    droite: { libelle: 'Put it off', effets: { ancetres: -10 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
  {
    ...(FR[4] as Carte),
    conseiller: 'The Yovogan, master of the port',
    texte: 'A trader offers salt in exchange for passing through unsearched.',
    gauche: { libelle: 'Take the deal', effets: { tresor: 10, cour: -5 } },
    droite: { libelle: 'Refuse', effets: { tresor: -5, ancetres: 5 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
  {
    ...(FR[5] as Carte),
    conseiller: 'The Migan, first minister',
    texte: 'Two villages are quarrelling over a well. Both await the throne’s word.',
    gauche: { libelle: 'Rule for the elder', effets: { cour: 5, greniers: -5 } },
    droite: { libelle: 'Share the well', effets: { cour: -5, greniers: 10 } },
    verso: { statut: 'invente', texte: 'Invented court scene. No dated fact matches it.' },
  },
];

export const NOM_DE_DEMONSTRATION = 'Démonstration';

export function regneDeDemonstration(langue: Langue): Regne {
  return { id: 'demonstration', saisons: SAISONS, cartes: langue === 'en' ? EN : FR };
}
