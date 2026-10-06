// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LANGUES } from '@/i18n/config';
import Reglages from './page';

afterEach(cleanup);

/**
 * Un écran sans sortie est une impasse : le joueur qui ouvre les réglages sur un téléphone
 * n'a que le bouton « retour » du navigateur, et il n'existe pas toujours — une page
 * ouverte depuis un lien partagé n'a pas d'historique derrière elle.
 */
describe('Réglages', () => {
  for (const langue of LANGUES) {
    it(`ramène à l'accueil en ${langue}`, async () => {
      render(await Reglages({ params: Promise.resolve({ lang: langue }) }));
      const retour = screen.getByTestId('retour');
      expect(retour.getAttribute('href')?.replace(/\/$/, '')).toBe(`/${langue}`);
      expect(retour.textContent).toBeTruthy();
    });
  }
});
