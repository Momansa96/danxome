import { describe, expect, it } from 'vitest';
import { tirer, tirerEntier } from './hasard';

function suite(graine: number, longueur: number): number[] {
  const valeurs: number[] = [];
  let etat = graine;
  for (let i = 0; i < longueur; i += 1) {
    const tirage = tirer(etat);
    valeurs.push(tirage.valeur);
    etat = tirage.etat;
  }
  return valeurs;
}

describe('tirer', () => {
  it('redonne la même suite pour la même graine', () => {
    expect(suite(1823, 50)).toEqual(suite(1823, 50));
  });

  it('donne des suites différentes pour des graines différentes', () => {
    expect(suite(1823, 10)).not.toEqual(suite(1894, 10));
  });

  it('reste dans [0, 1)', () => {
    for (const valeur of suite(7, 5000)) {
      expect(valeur).toBeGreaterThanOrEqual(0);
      expect(valeur).toBeLessThan(1);
    }
  });

  it('est à peu près uniforme', () => {
    const valeurs = suite(42, 20000);
    const moyenne = valeurs.reduce((somme, v) => somme + v, 0) / valeurs.length;
    expect(moyenne).toBeGreaterThan(0.48);
    expect(moyenne).toBeLessThan(0.52);
  });
});

describe('tirerEntier', () => {
  it('rend un entier dans [0, max)', () => {
    let etat = 3;
    for (let i = 0; i < 1000; i += 1) {
      const tirage = tirerEntier(etat, 6);
      expect(Number.isInteger(tirage.valeur)).toBe(true);
      expect(tirage.valeur).toBeGreaterThanOrEqual(0);
      expect(tirage.valeur).toBeLessThan(6);
      etat = tirage.etat;
    }
  });

  it('refuse un max invalide', () => {
    expect(() => tirerEntier(1, 0)).toThrow(RangeError);
    expect(() => tirerEntier(1, 2.5)).toThrow(RangeError);
  });
});
