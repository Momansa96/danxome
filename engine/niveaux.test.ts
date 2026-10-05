import { describe, expect, it } from 'vitest';
import { borner, heriter, niveauxDeDepart } from './niveaux';

describe('niveauxDeDepart', () => {
  it('met les cinq niveaux à 50', () => {
    expect(niveauxDeDepart()).toEqual({ armee: 50, greniers: 50, tresor: 50, cour: 50, ancetres: 50 });
  });
});

describe('borner', () => {
  it('ramène une valeur dans ses bornes', () => {
    expect(borner(-5, 0, 100)).toBe(0);
    expect(borner(140, 0, 100)).toBe(100);
    expect(borner(42, 0, 100)).toBe(42);
  });
});

describe('heriter', () => {
  it('démarre à mi-chemin entre 50 et la valeur finale', () => {
    const fin = { armee: 60, greniers: 40, tresor: 50, cour: 70, ancetres: 30 };
    expect(heriter(fin)).toEqual({ armee: 55, greniers: 45, tresor: 50, cour: 60, ancetres: 40 });
  });

  it('borne le départ entre 30 et 70, même après un règne brisé ou débordé', () => {
    const fin = { armee: 0, greniers: 100, tresor: 5, cour: 95, ancetres: 50 };
    expect(heriter(fin)).toEqual({ armee: 30, greniers: 70, tresor: 30, cour: 70, ancetres: 50 });
  });

  it('ne modifie pas les niveaux reçus', () => {
    const fin = { armee: 80, greniers: 80, tresor: 80, cour: 80, ancetres: 80 };
    heriter(fin);
    expect(fin.armee).toBe(80);
  });
});
