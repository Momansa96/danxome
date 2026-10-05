import { describe, expect, it } from 'vitest';
import { choix, cour, histoire } from './fixtures';
import { REGNE_FINI, etatInitial, jouer } from './jouer';
import { NIVEAU_DE_DEPART } from './niveaux';
import type { Regne } from './paquet';

/** Un règne d'une seule carte, pour isoler l'effet d'un choix. */
function regneDUneCarte(gauche: ReturnType<typeof choix>): Regne {
  return {
    id: 'essai',
    saisons: 1,
    cartes: [histoire('h-0', 0, { gauche, droite: choix('Droite') })],
  };
}

describe('etatInitial', () => {
  it('part de 50 partout, sans marque et sans carte jouée', () => {
    const etat = etatInitial(regneDUneCarte(choix('G')));
    expect(etat.niveaux.armee).toBe(NIVEAU_DE_DEPART);
    expect(etat.memoire).toBe(NIVEAU_DE_DEPART);
    expect(etat.saison).toBe(0);
    expect(etat.marques).toEqual([]);
    expect(etat.cartesJouees).toEqual([]);
    expect(etat.choix).toEqual([]);
  });

  it('accepte les niveaux hérités du règne précédent', () => {
    const herites = { armee: 62, greniers: 44, tresor: 70, cour: 30, ancetres: 51 };
    expect(etatInitial(regneDUneCarte(choix('G')), { niveaux: herites }).niveaux).toEqual(herites);
  });
});

describe('jouer', () => {
  it('applique les effets du côté choisi, et pas de l autre', () => {
    const regne = regneDUneCarte(choix('G', { armee: 10, tresor: -15 }));
    const { etat } = jouer(regne, etatInitial(regne), 'g');
    expect(etat.niveaux.armee).toBe(60);
    expect(etat.niveaux.tresor).toBe(35);
    expect(etat.niveaux.cour).toBe(NIVEAU_DE_DEPART);
  });

  it('borne un niveau entre 0 et 100 au lieu de le laisser déborder', () => {
    const regne = regneDUneCarte(choix('G', { armee: 20, tresor: -20 }));
    const depart = { ...etatInitial(regne), niveaux: { armee: 95, greniers: 50, tresor: 10, cour: 50, ancetres: 50 } };
    const { etat } = jouer(regne, depart, 'g');
    expect(etat.niveaux.armee).toBe(100);
    expect(etat.niveaux.tresor).toBe(0);
  });

  it('enregistre la saison, le choix et la carte jouée', () => {
    const regne = regneDUneCarte(choix('G'));
    const { etat } = jouer(regne, etatInitial(regne), 'g');
    expect(etat.saison).toBe(1);
    expect(etat.choix).toEqual(['g']);
    expect(etat.cartesJouees).toEqual(['h-0']);
  });

  it('pose une marque, et ne la pose pas deux fois', () => {
    const regne: Regne = {
      id: 'essai',
      saisons: 2,
      cartes: [
        histoire('h-0', 0, { gauche: choix('G', {}, 'tribut_refuse') }),
        histoire('h-1', 1, { gauche: choix('G', {}, 'tribut_refuse') }),
      ],
    };
    const un = jouer(regne, etatInitial(regne), 'g');
    const deux = jouer(regne, un.etat, 'g');
    expect(deux.etat.marques).toEqual(['tribut_refuse']);
  });

  describe('la Mémoire', () => {
    it('bouge et se borne comme un niveau visible', () => {
      const regne = regneDUneCarte(choix('G', { memoire: -20 }));
      const depart = { ...etatInitial(regne), memoire: 10 };
      expect(jouer(regne, depart, 'g').etat.memoire).toBe(0);
    });

    /** Section 5 : la Mémoire ne met jamais fin à un règne, à 0 comme à 100. */
    it('ne met jamais fin au règne, ni à 0 ni à 100', () => {
      const regne: Regne = {
        id: 'essai',
        saisons: 4,
        cartes: [histoire('h-0', 0, { gauche: choix('G', { memoire: -20 }) }), cour('c-1')],
      };
      const depart = { ...etatInitial(regne), memoire: 10 };
      const tour = jouer(regne, depart, 'g');
      expect(tour.etat.memoire).toBe(0);
      expect(tour.fin).toBeNull();
    });
  });

  describe('les fins', () => {
    it('rend la fin brisée dès que le choix vide un niveau', () => {
      const regne: Regne = {
        id: 'essai',
        saisons: 36,
        cartes: [histoire('h-0', 0, { gauche: choix('G', { tresor: -20 }) }), cour('c-1')],
      };
      const depart = { ...etatInitial(regne), niveaux: { armee: 50, greniers: 50, tresor: 15, cour: 50, ancetres: 50 } };
      expect(jouer(regne, depart, 'g').fin).toEqual({ fin: 'brise', niveau: 'tresor' });
    });

    it('rend la fin accomplie à la dernière saison', () => {
      const regne = regneDUneCarte(choix('G'));
      expect(jouer(regne, etatInitial(regne), 'g').fin).toEqual({ fin: 'accompli' });
    });

    /** Un règne fini ne se rejoue pas : c'est un défaut d'appel, pas un cas de jeu. */
    it('refuse de jouer une carte après la fin du règne', () => {
      const regne = regneDUneCarte(choix('G'));
      const { etat } = jouer(regne, etatInitial(regne), 'g');
      expect(() => jouer(regne, etat, 'g')).toThrow(REGNE_FINI);
    });
  });

  /**
   * La promesse du code de rejeu (section 5) : une graine et une suite de bits suffisent
   * à refaire la partie. Si ce test tombe, le lien de partage ne rejoue plus la partie
   * qu'il prétend rejouer.
   */
  describe('reproductibilité', () => {
    const regne: Regne = {
      id: 'essai',
      saisons: 6,
      cartes: [
        histoire('h-0', 0, { gauche: choix('G', { armee: 10 }), droite: choix('D', { cour: -10 }) }),
        cour('c-1', { gauche: choix('G', { tresor: 5 }), droite: choix('D', { tresor: -5 }) }),
        cour('c-2', { gauche: choix('G', { greniers: 10 }), droite: choix('D', { ancetres: -10 }) }),
        cour('c-3', { gauche: choix('G', { cour: 5 }), droite: choix('D', { armee: -5 }) }),
        cour('c-4', { gauche: choix('G', { memoire: -10 }), droite: choix('D', { memoire: 10 }) }),
        cour('c-5', { gauche: choix('G', { greniers: -5 }), droite: choix('D', { tresor: 10 }) }),
      ],
    };
    const suite: ('g' | 'd')[] = ['g', 'd', 'd', 'g', 'g', 'd'];

    function derouler(graine: number) {
      let etat = etatInitial(regne, { graine });
      for (const cote of suite) etat = jouer(regne, etat, cote).etat;
      return etat;
    }

    it('la même graine et la même suite de choix donnent le même état final', () => {
      expect(derouler(42)).toEqual(derouler(42));
    });

    it('une autre graine change l ordre des cartes de cour', () => {
      expect(derouler(42).cartesJouees).not.toEqual(derouler(1312).cartesJouees);
    });

    it('ne rejoue jamais deux fois la même carte', () => {
      const jouees = derouler(42).cartesJouees;
      expect(new Set(jouees).size).toBe(jouees.length);
    });
  });
});
