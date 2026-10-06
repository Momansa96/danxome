import { describe, expect, it } from 'vitest';
import { saisonsDu } from '../engine/regnes';
import { regneDuJour, regneJouable } from './regnes';

describe('regneJouable', () => {
  it('rend le paquet français de Houégbadja, avec la durée du règne', () => {
    const regne = regneJouable('houegbadja', 'fr');
    expect(regne?.cartes).toHaveLength(40);
    expect(regne?.saisons).toBe(saisonsDu('houegbadja'));
  });

  it('ne rend rien pour une langue sans cartes', () => {
    expect(regneJouable('houegbadja', 'en')).toBeNull();
  });

  it('ne rend rien pour un règne pas encore écrit', () => {
    expect(regneJouable('agadja', 'fr')).toBeNull();
  });
});

/**
 * Le compte des cartes vient du cahier, section 9 : dix cartes d'histoire à des saisons
 * fixes, trente de cour. Le paquet se tire sans remise, donc un règne de trente-six
 * saisons consomme vingt-six cartes de cour : en avoir moins ferait échouer la partie au
 * bord de la fin, là où le joueur a le plus à perdre.
 */
describe('le paquet de Houégbadja', () => {
  const cartes = regneJouable('houegbadja', 'fr')?.cartes ?? [];

  it('porte les dix cartes d histoire du cahier', () => {
    expect(cartes.filter((carte) => carte.type === 'histoire')).toHaveLength(10);
  });

  it('porte assez de cartes de cour pour aller au bout du règne', () => {
    const saisons = saisonsDu('houegbadja') ?? 0;
    const histoire = cartes.filter((carte) => carte.type === 'histoire').length;
    const cour = cartes.filter((carte) => carte.type === 'cour');
    expect(cour.length).toBeGreaterThanOrEqual(saisons - histoire);
  });

  /**
   * Une carte conditionnée à une marque disparaît quand la marque n'est pas posée. Si les
   * conditionnelles étaient trop nombreuses, le paquet pourrait s'épuiser dans la partie
   * où le joueur a refusé les institutions — la pire à casser, puisqu'elle est le fruit
   * d'un choix assumé.
   */
  it('garde assez de cartes même quand toutes les conditionnelles tombent', () => {
    const saisons = saisonsDu('houegbadja') ?? 0;
    const histoire = cartes.filter((carte) => carte.type === 'histoire').length;
    const inconditionnelles = cartes.filter(
      (carte) => carte.type === 'cour' && carte.requiert === undefined && carte.exclut === undefined,
    );
    expect(inconditionnelles.length).toBeGreaterThanOrEqual(saisons - histoire);
  });
});

describe('regneDuJour', () => {
  it('sert le vrai règne en français', () => {
    expect(regneDuJour('fr').nom).toBe('Houégbadja');
  });

  /** Tant que la traduction n'existe pas, mieux vaut une démonstration qui s'annonce. */
  it('sert la démonstration en anglais, faute de traduction', () => {
    expect(regneDuJour('en').regne.id).toBe('demonstration');
  });
});
