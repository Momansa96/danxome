import { describe, expect, it } from 'vitest';
import { choix, cour } from '../engine/fixtures';
import type { Regne } from '../engine/paquet';
import { PROFILS, ecartsAuxCibles, simuler, simulerTousLesProfils } from './simuler';

/**
 * Un règne d'essai où la guerre finit par déborder.
 *
 * Le côté droit gonfle toujours l'Armée : le profil guerrier la pousse donc à 100 et fait
 * déborder son règne. Le côté gauche touche un niveau différent d'une carte à l'autre,
 * par petits pas — c'est ce qui fait que l'ordre du paquet change le résultat, sans quoi
 * deux graines rendraient le même rapport et le test de reproductibilité ne prouverait
 * rien.
 */
const NIVEAUX_TOURNANTS = ['greniers', 'tresor', 'cour', 'ancetres'] as const;

const regne: Regne = {
  id: 'essai',
  saisons: 12,
  cartes: Array.from({ length: 14 }, (_, numero) =>
    cour(`c-${numero}`, {
      gauche: choix('Tenir la cour', {
        [NIVEAUX_TOURNANTS[numero % NIVEAUX_TOURNANTS.length] as string]: numero % 2 === 0 ? 5 : -5,
      }),
      droite: choix('Lever des hommes', { armee: 10, tresor: -5 }),
    }),
  ),
};

describe('simuler', () => {
  it('compte autant de parties que demandé', () => {
    const rapport = simuler(regne, 'aleatoire', 50);
    const total = rapport.fins.accompli + rapport.fins.brise + rapport.fins.deborde;
    expect(total + rapport.paquetsVides).toBe(50);
  });

  /** Sans reproductibilité, un rapport d'équilibre ne se compare pas d'une semaine à l'autre. */
  it('rend exactement le même rapport pour la même graine', () => {
    expect(simuler(regne, 'aleatoire', 100, 42)).toEqual(simuler(regne, 'aleatoire', 100, 42));
  });

  it('rend un rapport différent pour une autre graine', () => {
    expect(simuler(regne, 'aleatoire', 100, 42)).not.toEqual(simuler(regne, 'aleatoire', 100, 7));
  });

  /**
   * Le profil doit peser sur le résultat. S'il ne change rien, les trois colonnes du
   * rapport sont la même mesure répétée, et l'équilibrage se règle à l'aveugle.
   */
  it('le prudent accomplit plus de règnes que le guerrier sur un règne qui punit la guerre', () => {
    const prudent = simuler(regne, 'prudent', 200, 3);
    const guerrier = simuler(regne, 'guerrier', 200, 3);
    expect(prudent.accomplis).toBeGreaterThan(guerrier.accomplis);
  });

  it('couvre les trois profils', () => {
    const rapports = simulerTousLesProfils(regne, 20);
    expect(rapports.map((rapport) => rapport.profil)).toEqual([...PROFILS]);
  });

  /** Un paquet épuisé est une erreur de contenu : il se compte à part, pas comme une fin. */
  it('compte à part les parties sans carte jouable', () => {
    const court: Regne = { ...regne, saisons: 12, cartes: regne.cartes.slice(0, 2) };
    expect(simuler(court, 'aleatoire', 10).paquetsVides).toBe(10);
  });
});

describe('ecartsAuxCibles', () => {
  it('ne signale rien quand tout est dans les cibles', () => {
    const rapports = [
      { profil: 'aleatoire' as const, parties: 100, fins: { accompli: 30, brise: 35, deborde: 35 }, accomplis: 30, paquetsVides: 0 },
      { profil: 'prudent' as const, parties: 100, fins: { accompli: 70, brise: 15, deborde: 15 }, accomplis: 70, paquetsVides: 0 },
      { profil: 'guerrier' as const, parties: 100, fins: { accompli: 40, brise: 30, deborde: 30 }, accomplis: 40, paquetsVides: 0 },
    ];
    // Les accomplis pèsent 140 sur 300, soit 46,7 % : au-delà des 35 % admis par fin.
    expect(ecartsAuxCibles(rapports)).toEqual([
      'la fin « accompli » pèse 46.7 %, au-delà des 35 % admis',
    ]);
  });

  it('signale un profil hors de sa cible', () => {
    const rapports = [
      { profil: 'prudent' as const, parties: 100, fins: { accompli: 20, brise: 40, deborde: 40 }, accomplis: 20, paquetsVides: 0 },
    ];
    expect(ecartsAuxCibles(rapports).some((ecart) => ecart.includes('prudent'))).toBe(true);
  });

  it('signale les parties sans carte jouable', () => {
    const rapports = [
      { profil: 'aleatoire' as const, parties: 100, fins: { accompli: 30, brise: 35, deborde: 30 }, accomplis: 30.9, paquetsVides: 5 },
    ];
    expect(ecartsAuxCibles(rapports).some((ecart) => ecart.includes('sans carte jouable'))).toBe(true);
  });
});
