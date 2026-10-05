import { describe, expect, it } from 'vitest';
import { cour, histoire } from './fixtures';
import { etatInitial } from './jouer';
import { PAQUET_VIDE, eligible, tirerCarte, type Regne } from './paquet';

const regne: Regne = {
  id: 'essai',
  saisons: 4,
  cartes: [
    histoire('h-0', 0),
    histoire('h-2', 2),
    cour('c-1'),
    cour('c-2'),
    cour('c-3'),
  ],
};

describe('eligible', () => {
  it('accepte une carte sans condition', () => {
    expect(eligible(cour('c'), [])).toBe(true);
  });

  it('refuse une carte dont une marque requise manque', () => {
    expect(eligible(cour('c', { requiert: ['tribut_refuse'] }), [])).toBe(false);
    expect(eligible(cour('c', { requiert: ['tribut_refuse'] }), ['tribut_refuse'])).toBe(true);
  });

  it('exige toutes les marques requises, pas une seule', () => {
    const carte = cour('c', { requiert: ['a', 'b'] });
    expect(eligible(carte, ['a'])).toBe(false);
    expect(eligible(carte, ['a', 'b'])).toBe(true);
  });

  it('refuse une carte dont une marque exclue est posée', () => {
    expect(eligible(cour('c', { exclut: ['palais_brule'] }), ['palais_brule'])).toBe(false);
  });
});

describe('tirerCarte', () => {
  it('sert la carte d histoire de la saison, sans toucher au hasard', () => {
    const etat = etatInitial(regne, { graine: 7 });
    const tirage = tirerCarte(regne, etat);
    expect(tirage.carte.id).toBe('h-0');
    expect(tirage.graine).toBe(7);
  });

  it('tire une carte de cour quand aucune carte d histoire ne tombe', () => {
    const etat = { ...etatInitial(regne, { graine: 7 }), saison: 1 };
    const tirage = tirerCarte(regne, etat);
    expect(tirage.carte.type).toBe('cour');
    expect(tirage.graine).not.toBe(7);
  });

  /** Sans ça, ni la simulation ni le code de rejeu ne tiennent (section 5 du cahier). */
  it('redonne la même carte pour le même état', () => {
    const etat = { ...etatInitial(regne, { graine: 7 }), saison: 1 };
    expect(tirerCarte(regne, etat).carte.id).toBe(tirerCarte(regne, etat).carte.id);
  });

  it('ne resert pas une carte déjà jouée', () => {
    const etat = {
      ...etatInitial(regne, { graine: 7 }),
      saison: 1,
      cartesJouees: ['h-0', 'c-1', 'c-2'],
    };
    expect(tirerCarte(regne, etat).carte.id).toBe('c-3');
  });

  it('écarte une carte de cour que les marques excluent', () => {
    const avecExclusion: Regne = {
      ...regne,
      cartes: [cour('c-1', { exclut: ['paix' ] }), cour('c-2')],
    };
    const etat = { ...etatInitial(avecExclusion, { graine: 7 }), marques: ['paix'] };
    expect(tirerCarte(avecExclusion, etat).carte.id).toBe('c-2');
  });

  /**
   * Échouer bruyamment : un paquet épuisé est une erreur de contenu, pas un cas de jeu.
   * Le validateur du lot 2 doit l'empêcher ; si elle passe quand même, elle doit laisser
   * une trace greppable au lieu d'une carte vide à l'écran.
   */
  it('échoue bruyamment quand plus aucune carte n est jouable', () => {
    const etat = {
      ...etatInitial(regne, { graine: 7 }),
      saison: 1,
      cartesJouees: ['c-1', 'c-2', 'c-3'],
    };
    expect(() => tirerCarte(regne, etat)).toThrow(PAQUET_VIDE);
  });

  it('sert une carte de cour quand la carte d histoire de la saison est exclue', () => {
    const bloquee: Regne = {
      ...regne,
      cartes: [histoire('h-0', 0, { exclut: ['paix'] }), cour('c-1')],
    };
    const etat = { ...etatInitial(bloquee, { graine: 7 }), marques: ['paix'] };
    expect(tirerCarte(bloquee, etat).carte.id).toBe('c-1');
  });
});
