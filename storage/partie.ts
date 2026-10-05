/**
 * La partie en cours, rangée sur l'appareil du joueur.
 *
 * Aucun compte, aucune donnée personnelle, rien qui parte sur un serveur (décision
 * D-05) : une seule clé, versionnée, et rien d'autre n'est touché.
 *
 * Le magasin est passé en paramètre plutôt que lu dans `window` : c'est ce qui rend ce
 * module testable sans navigateur, et ce qui permet de lui passer `null` pendant le
 * rendu statique, où aucun stockage n'existe.
 */
import { NIVEAUX } from '../engine/niveaux';
import type { EtatRegne, Niveau } from '../engine/types';

export const VERSION = 1;

/** Clé versionnée du cahier des charges, section 5. */
export const CLE = `danxome:v${VERSION}`;

interface Rangee {
  version: number;
  etat: EtatRegne;
}

/**
 * Rend la partie rangée, ou null.
 *
 * Null dès que quoi que ce soit cloche : contenu illisible, version différente, état
 * incomplet. Compléter un état à moitié lu mélangerait deux parties — des niveaux d'une
 * version, des marques d'une autre — et rendrait un état impossible que rien ensuite ne
 * saurait rattraper. Une partie perdue se rejoue ; une partie corrompue se constate trop
 * tard.
 */
export function lire(magasin: Storage | null): EtatRegne | null {
  const brut = essayer(() => magasin?.getItem(CLE) ?? null, null);
  if (brut === null) return null;

  const rangee = essayer<unknown>(() => JSON.parse(brut), null);
  if (!estObjet(rangee)) return null;
  if (rangee['version'] !== VERSION) return null;

  const etat = rangee['etat'];
  return estEtat(etat) ? etat : null;
}

export function ecrire(magasin: Storage | null, etat: EtatRegne): void {
  const rangee: Rangee = { version: VERSION, etat };
  // Le stockage peut refuser : navigation privée, quota atteint, site bloqué. Le jeu
  // continue alors sans sauvegarde plutôt que de s'arrêter, et l'écran ne promet rien.
  essayer(() => magasin?.setItem(CLE, JSON.stringify(rangee)), undefined);
}

export function effacer(magasin: Storage | null): void {
  essayer(() => magasin?.removeItem(CLE), undefined);
}

/** Le magasin du navigateur, ou null pendant le rendu statique. */
export function magasinDuNavigateur(): Storage | null {
  return essayer(() => (typeof window === 'undefined' ? null : window.localStorage), null);
}

function essayer<T>(action: () => T, defaut: T): T {
  try {
    return action();
  } catch {
    return defaut;
  }
}

function estObjet(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === 'object' && valeur !== null && !Array.isArray(valeur);
}

function estEtat(valeur: unknown): valeur is EtatRegne {
  if (!estObjet(valeur)) return false;

  const champs =
    typeof valeur['regne'] === 'string' &&
    typeof valeur['graine'] === 'number' &&
    typeof valeur['saison'] === 'number' &&
    typeof valeur['memoire'] === 'number' &&
    estListeDeTextes(valeur['marques']) &&
    estListeDeTextes(valeur['cartesJouees']) &&
    estListeDeTextes(valeur['choix']);
  if (!champs) return false;

  const niveaux = valeur['niveaux'];
  if (!estObjet(niveaux)) return false;
  return NIVEAUX.every((niveau: Niveau) => typeof niveaux[niveau] === 'number');
}

function estListeDeTextes(valeur: unknown): boolean {
  return Array.isArray(valeur) && valeur.every((element) => typeof element === 'string');
}
