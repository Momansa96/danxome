/**
 * Simulateur d'équilibre.
 *
 * Dix mille parties par règne et trois profils de joueur automatique (cahier des
 * charges, section 5). Il répond à une seule question : les cibles d'équilibre sont-elles
 * tenues, ou faut-il retoucher des cartes ?
 *
 * Tout est reproductible. Le hasard du joueur automatique a son propre fil de graines,
 * séparé de celui du paquet : sans quoi le choix du joueur ferait avancer le tirage des
 * cartes, et deux profils ne verraient pas les mêmes paquets — on ne comparerait alors
 * plus rien.
 */
import { finDeRegne, type Fin } from '../engine/fins';
import { tirer } from '../engine/hasard';
import { jouer, etatInitial } from '../engine/jouer';
import { NIVEAUX } from '../engine/niveaux';
import { PAQUET_VIDE, type Regne } from '../engine/paquet';
import type { Cote, EtatRegne } from '../engine/types';

export const PROFILS = ['aleatoire', 'prudent', 'guerrier'] as const;
export type Profil = (typeof PROFILS)[number];

/** Cibles de la section 5 : part de règnes accomplis attendue, par profil. */
export const CIBLES: Record<Profil, { min: number; max: number }> = {
  aleatoire: { min: 20, max: 40 },
  prudent: { min: 60, max: 80 },
  guerrier: { min: 30, max: 50 },
};

/** Aucune façon de perdre ne doit dépasser cette part, tous profils confondus. */
export const PART_MAXIMALE_PAR_FIN = 35;

/**
 * Les fins que le plafond surveille : celles qui coupent un règne avant son terme.
 *
 * Le cahier écrivait « aucune fin », et ce mot-là rendait ses propres cibles impossibles.
 * Posons chaque profil pile au minimum de sa cible — 20, 60 et 30 % de règnes accomplis :
 * les accomplis pèsent déjà 36,7 % de l'ensemble, au-dessus des 35 %. Aucune carte, aucun
 * réglage ne fait descendre ce nombre, puisqu'il ne dépend que des cibles elles-mêmes.
 *
 * Le plafond ne visait pas le règne mené à son terme. Il vise le jeu où tout le monde perd
 * de la même façon : si les trois quarts des parties finissent sur des greniers vides, le
 * joueur apprend une seule leçon et le reste du paquet ne sert à rien. C'est pour cela que
 * `accompli` en sort, et que `brise` et `deborde` y restent.
 */
export const FINS_PLAFONNEES = ['brise', 'deborde'] as const;

export interface Rapport {
  profil: Profil;
  parties: number;
  fins: Record<Fin, number>;
  /** Part de règnes accomplis, en pour cent, arrondie au dixième. */
  accomplis: number;
  /** Parties abandonnées faute de carte jouable. Toute autre valeur que 0 est un défaut. */
  paquetsVides: number;
}

interface Decision {
  cote: Cote;
  /** Graine du joueur après la décision. */
  graine: number;
}

/**
 * Joue une partie et rend sa fin.
 *
 * Un paquet épuisé n'est pas une fin de règne : c'est une erreur de contenu. Elle est
 * comptée à part au lieu d'être noyée dans les statistiques, sinon un règne impossible à
 * jouer jusqu'au bout ressemblerait à un règne très souvent brisé.
 */
function unePartie(regne: Regne, profil: Profil, graineDuPaquet: number, graineDuJoueur: number): Fin | null {
  let etat = etatInitial(regne, { graine: graineDuPaquet });
  let graine = graineDuJoueur;

  for (let saison = 0; saison < regne.saisons; saison += 1) {
    try {
      // Le paquet peut s'épuiser aussi bien quand le profil essaie les deux côtés que
      // lorsque le choix est joué : les deux passent par le même tirage.
      const decision: Decision = decider(regne, etat, profil, graine);
      graine = decision.graine;

      const tour = jouer(regne, etat, decision.cote);
      etat = tour.etat;
      if (tour.fin !== null) return tour.fin.fin;
    } catch (erreur) {
      if (erreur instanceof Error && erreur.message.includes(PAQUET_VIDE)) return null;
      throw erreur;
    }
  }

  return finDeRegne(etat.niveaux, etat.saison, regne.saisons)?.fin ?? 'accompli';
}

function decider(regne: Regne, etat: EtatRegne, profil: Profil, graine: number): Decision {
  if (profil === 'aleatoire') {
    const tirage = tirer(graine);
    return { cote: tirage.valeur < 0.5 ? 'g' : 'd', graine: tirage.etat };
  }

  // Les deux profils raisonnés regardent l'état que chaque côté produirait. `jouer` étant
  // pur, l'essayer ne coûte rien et ne laisse aucune trace.
  const gauche = jouer(regne, etat, 'g').etat;
  const droite = jouer(regne, etat, 'd').etat;

  const note = profil === 'prudent' ? noterPrudent : noterGuerrier;
  return { cote: note(droite) > note(gauche) ? 'd' : 'g', graine };
}

/** Le prudent éloigne le niveau le plus menacé des deux bords. */
function noterPrudent(etat: EtatRegne): number {
  return Math.min(...NIVEAUX.map((niveau) => Math.min(etat.niveaux[niveau], 100 - etat.niveaux[niveau])));
}

/** Le guerrier pousse l'Armée, et départage sur le Trésor qui la finance. */
function noterGuerrier(etat: EtatRegne): number {
  return etat.niveaux.armee * 100 + etat.niveaux.tresor;
}

export function simuler(regne: Regne, profil: Profil, parties: number, graineDeDepart = 1): Rapport {
  const fins: Record<Fin, number> = { accompli: 0, brise: 0, deborde: 0 };
  let paquetsVides = 0;

  for (let numero = 0; numero < parties; numero += 1) {
    // Deux fils de graines distincts, pour que tous les profils voient les mêmes paquets.
    const fin = unePartie(regne, profil, graineDeDepart + numero, graineDeDepart + numero * 7919);
    if (fin === null) paquetsVides += 1;
    else fins[fin] += 1;
  }

  const jouees = parties - paquetsVides;
  return {
    profil,
    parties,
    fins,
    accomplis: jouees === 0 ? 0 : Math.round((fins.accompli / jouees) * 1000) / 10,
    paquetsVides,
  };
}

export function simulerTousLesProfils(regne: Regne, parties: number, graineDeDepart = 1): Rapport[] {
  return PROFILS.map((profil) => simuler(regne, profil, parties, graineDeDepart));
}

/** Les écarts aux cibles de la section 5, vides si le règne est équilibré. */
export function ecartsAuxCibles(rapports: readonly Rapport[]): string[] {
  const ecarts: string[] = [];
  const total = rapports.reduce((somme, rapport) => somme + rapport.parties - rapport.paquetsVides, 0);
  const parFin: Record<Fin, number> = { accompli: 0, brise: 0, deborde: 0 };

  for (const rapport of rapports) {
    const cible = CIBLES[rapport.profil];
    if (rapport.paquetsVides > 0) {
      ecarts.push(`${rapport.profil} : ${rapport.paquetsVides} parties sans carte jouable`);
    }
    if (rapport.accomplis < cible.min || rapport.accomplis > cible.max) {
      ecarts.push(
        `${rapport.profil} : ${rapport.accomplis} % de règnes accomplis, la cible est ${cible.min} à ${cible.max} %`,
      );
    }
    for (const fin of ['accompli', 'brise', 'deborde'] as const) parFin[fin] += rapport.fins[fin];
  }

  if (total === 0) return ecarts;
  for (const fin of FINS_PLAFONNEES) {
    const part = Math.round((parFin[fin] / total) * 1000) / 10;
    if (part > PART_MAXIMALE_PAR_FIN) {
      ecarts.push(`la fin « ${fin} » pèse ${part} %, au-delà des ${PART_MAXIMALE_PAR_FIN} % admis`);
    }
  }
  return ecarts;
}
