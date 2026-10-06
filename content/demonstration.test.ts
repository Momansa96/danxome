import { describe, expect, it } from 'vitest';
import { LANGUES } from '../i18n/config';
import { validerCartes } from '../scripts/valider';
import { regneDeDemonstration } from './demonstration';

/**
 * Le règne de démonstration n'échappe pas au validateur. Sans ce test, des cartes de
 * dépannage pourraient tenir des longueurs ou des pas que le vrai contenu n'a pas le
 * droit d'avoir, et l'écran serait réglé sur des cartes impossibles.
 */
describe('le règne de démonstration', () => {
  for (const langue of LANGUES) {
    it(`passe la validation en ${langue}`, () => {
      const regne = regneDeDemonstration(langue);
      const problemes = validerCartes(regne.cartes, {
        fichier: `content/demonstration.ts (${langue})`,
        regne: regne.id,
        saisons: regne.saisons,
        // Aucune entrée : ces scènes sont inventées, donc sans source à confronter.
        bible: new Map(),
      });
      expect(problemes).toEqual([]);
    });
  }

  it('porte assez de cartes pour tenir toutes ses saisons', () => {
    const regne = regneDeDemonstration('fr');
    expect(regne.cartes.length).toBeGreaterThanOrEqual(regne.saisons);
  });
});
