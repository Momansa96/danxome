/**
 * Validateur du contenu.
 *
 * Il tourne dans la porte de vérification, donc à chaque commit poussé, et il refuse
 * une carte avant qu'elle n'atteigne le joueur. Il ne lève pas d'exception : il rend la
 * liste complète des problèmes, pour qu'une passe de rédaction les voie tous d'un coup
 * au lieu de les découvrir un par un.
 *
 * Il contrôle la forme, les règles mécaniques, et le seul point de fond qu'une machine
 * puisse tenir : qu'une carte n'annonce pas plus que la source qu'elle cite. Que le verso
 * dise bien ce que son entrée affirme reste la seconde passe humaine du circuit de la
 * section 9 du cahier.
 */
import { NIVEAUX } from '../engine/niveaux';
import { NOMS_DE_GLYPHES } from '../glyphs';
import type { StatutBible } from './bible';

export const LIMITE_TEXTE = 160;
export const LIMITE_LIBELLE = 28;
export const PAS_ADMIS: readonly number[] = [5, 10, 15, 20];
export const NIVEAUX_PAR_CHOIX_MAX = 3;

const STATUTS: readonly string[] = ['atteste', 'tradition', 'invente'];
const SANS_SOURCE = 'invente';
const TYPES: readonly string[] = ['histoire', 'cour'];
const CIBLES = new Set<string>([...NIVEAUX, 'memoire']);

export interface Probleme {
  /** Où regarder : fichier et carte. */
  ou: string;
  /** Ce qui ne va pas, en une phrase. */
  quoi: string;
}

export interface Contexte {
  fichier: string;
  regne: string;
  saisons: number;
  /** Les entrées de la bible et la force que chacune se reconnaît. */
  bible: ReadonlyMap<string, StatutBible>;
}

const GLYPHES = new Set(NOMS_DE_GLYPHES);

export function validerCartes(brutes: unknown, contexte: Contexte): Probleme[] {
  if (!Array.isArray(brutes)) {
    return [{ ou: contexte.fichier, quoi: 'le fichier ne contient pas une liste de cartes' }];
  }

  const problemes: Probleme[] = [];
  const vus = new Set<string>();
  const saisons = new Map<number, string>();

  brutes.forEach((brute, index) => {
    const carte = objet(brute);
    const id = typeof carte?.['id'] === 'string' ? carte['id'] : `carte n° ${index + 1}`;
    const ou = `${contexte.fichier} / ${id}`;
    const signaler = (quoi: string) => problemes.push({ ou, quoi });

    if (carte === null) {
      signaler("ce n'est pas une carte");
      return;
    }
    if (typeof carte['id'] !== 'string') {
      signaler('identifiant absent ou non textuel');
      return;
    }
    if (vus.has(carte['id'])) {
      signaler('deux cartes portent cet identifiant');
      return;
    }
    vus.add(carte['id']);

    controlerTexte(carte, signaler);
    controlerPlace(carte, contexte, saisons, signaler);
    controlerVerso(carte['verso'], contexte, signaler);
    for (const cote of ['gauche', 'droite'] as const) {
      controlerChoix(carte[cote], cote, signaler);
    }
  });

  return problemes;
}

/** Les deux langues doivent porter exactement les mêmes cartes (section 10 du cahier). */
export function validerTraductions(fr: string[], en: string[], regne: string): Probleme[] {
  const problemes: Probleme[] = [];
  const cote = (ici: string[], ailleurs: string[], langue: string, autre: string) => {
    const connus = new Set(ailleurs);
    for (const id of ici) {
      if (!connus.has(id)) {
        problemes.push({ ou: `${regne} / ${id}`, quoi: `présente en ${langue}, absente en ${autre}` });
      }
    }
  };
  cote(fr, en, 'français', 'anglais');
  cote(en, fr, 'anglais', 'français');
  return problemes;
}

function controlerTexte(carte: Record<string, unknown>, signaler: (quoi: string) => void): void {
  if (typeof carte['conseiller'] !== 'string' || carte['conseiller'] === '') {
    signaler('conseiller absent');
  }
  const texte = carte['texte'];
  if (typeof texte !== 'string' || texte === '') {
    signaler('texte absent');
  } else if (longueur(texte) > LIMITE_TEXTE) {
    signaler(`texte de ${longueur(texte)} caractères, la limite est ${LIMITE_TEXTE}`);
  }

  // Une carte qui cite un dessin inexistant laisserait un trou dans la niche, et ce trou
  // ne se verrait qu'à l'écran, longtemps après la relecture.
  const glyphe = carte['glyphe'];
  if (glyphe !== undefined && (typeof glyphe !== 'string' || !GLYPHES.has(glyphe))) {
    signaler(`le glyphe « ${String(glyphe)} » n'existe pas dans glyphs/`);
  }
}

function controlerPlace(
  carte: Record<string, unknown>,
  contexte: Contexte,
  saisons: Map<number, string>,
  signaler: (quoi: string) => void,
): void {
  if (carte['regne'] !== contexte.regne) {
    signaler(`règne « ${String(carte['regne'])} » alors que le fichier porte « ${contexte.regne} »`);
  }

  const type = carte['type'];
  if (typeof type !== 'string' || !TYPES.includes(type)) {
    signaler(`type « ${String(type)} » inconnu : ${TYPES.join(' ou ')}`);
    return;
  }

  const saison = carte['saison'];
  if (type === 'cour') {
    if (saison !== undefined) signaler('une carte de cour est tirée au hasard : elle ne fixe pas de saison');
    return;
  }
  if (typeof saison !== 'number' || !Number.isInteger(saison)) {
    signaler("une carte d'histoire tombe à une saison fixe, qui manque ici");
    return;
  }
  if (saison < 0 || saison >= contexte.saisons) {
    signaler(`saison ${saison} hors du règne, qui compte ${contexte.saisons} saisons`);
    return;
  }
  const occupant = saisons.get(saison);
  if (occupant !== undefined) {
    signaler(`saison ${saison} déjà prise par « ${occupant} » : l'une des deux ne sortirait jamais`);
    return;
  }
  const id = carte['id'];
  saisons.set(saison, typeof id === 'string' ? id : String(saison));
}

function controlerVerso(
  brut: unknown,
  contexte: Contexte,
  signaler: (quoi: string) => void,
): void {
  const verso = objet(brut);
  if (verso === null) {
    signaler('verso absent');
    return;
  }
  if (typeof verso['texte'] !== 'string' || verso['texte'] === '') {
    signaler('texte du verso absent');
  }

  const statut = verso['statut'];
  if (typeof statut !== 'string' || !STATUTS.includes(statut)) {
    signaler(`statut « ${String(statut)} » inconnu : ${STATUTS.join(', ')}`);
    return;
  }

  const source = verso['source'];
  if (statut === SANS_SOURCE) {
    // Règle 6 de la section 4 : la carte inventée n'a pas de source, et le verso le dit
    // au joueur. Lui en prêter une, c'est faire passer une invention pour un fait.
    if (source !== undefined) signaler('carte inventée, donc sans source : retirer la source');
    return;
  }
  if (typeof source !== 'string' || source === '') {
    signaler(`statut « ${statut} » : une source de bible est obligatoire`);
    return;
  }
  const force = contexte.bible.get(source);
  if (force === undefined) {
    signaler(`la source « ${source} » ne correspond à aucune entrée de la bible`);
    return;
  }

  // Une carte peut en dire moins que sa source, jamais plus. Annoncer « attesté » sur une
  // entrée que la bible donne pour tradition ou pour débattue, c'est présenter au joueur
  // un récit comme un fait — et le verso est précisément l'endroit où le jeu promet de
  // faire la différence.
  if (statut === 'atteste' && force !== 'atteste') {
    signaler(`carte « attesté » adossée à « ${source} », que la bible donne pour ${force}`);
  }
}

function controlerChoix(brut: unknown, cote: string, signaler: (quoi: string) => void): void {
  const choix = objet(brut);
  if (choix === null) {
    signaler(`choix « ${cote} » absent`);
    return;
  }

  const libelle = choix['libelle'];
  if (typeof libelle !== 'string' || libelle === '') {
    signaler(`libellé du choix « ${cote} » absent`);
  } else if (longueur(libelle) > LIMITE_LIBELLE) {
    signaler(`libellé « ${cote} » de ${longueur(libelle)} caractères, la limite est ${LIMITE_LIBELLE}`);
  }

  if (choix['marque'] !== undefined && typeof choix['marque'] !== 'string') {
    signaler(`la marque du choix « ${cote} » n'est pas un texte`);
  }

  const effets = objet(choix['effets']);
  if (effets === null) {
    signaler(`effets du choix « ${cote} » absents`);
    return;
  }

  const cibles = Object.keys(effets);
  if (cibles.length === 0) {
    signaler(`le choix « ${cote} » ne touche aucun niveau`);
  } else if (cibles.length > NIVEAUX_PAR_CHOIX_MAX) {
    signaler(
      `le choix « ${cote} » touche ${cibles.length} niveaux, le cahier en autorise ${NIVEAUX_PAR_CHOIX_MAX}`,
    );
  }

  for (const cible of cibles) {
    if (!CIBLES.has(cible)) {
      signaler(`le choix « ${cote} » touche « ${cible} », qui n'est pas un niveau`);
      continue;
    }
    const pas = effets[cible];
    if (typeof pas !== 'number' || !PAS_ADMIS.includes(Math.abs(pas))) {
      signaler(
        `le choix « ${cote} » bouge « ${cible} » de ${String(pas)} : les pas admis sont ${PAS_ADMIS.join(', ')}`,
      );
    }
  }
}

function objet(valeur: unknown): Record<string, unknown> | null {
  return typeof valeur === 'object' && valeur !== null && !Array.isArray(valeur)
    ? (valeur as Record<string, unknown>)
    : null;
}

/**
 * Longueur telle que le joueur la voit : « é » compte pour un, et une émoticône aussi.
 * `String.length` compte des unités UTF-16, ce qui gonflerait la mesure.
 */
const SEGMENTEUR = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('fr') : null;

function longueur(texte: string): number {
  if (SEGMENTEUR === null) return [...texte].length;
  return [...SEGMENTEUR.segment(texte)].length;
}
