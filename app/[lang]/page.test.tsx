// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LANGUES } from '@/i18n/config';
import Accueil from './page';

afterEach(cleanup);

/** Rend l'accueil comme Next le ferait : un composant serveur asynchrone. */
async function poser(lang: string) {
  render(await Accueil({ params: Promise.resolve({ lang }) }));
}

/**
 * La barre finale est ajoutée au build par `trailingSlash: true`, pas par la page : le
 * HTML exporté dans `out/` porte bien « /fr/jeu/ », quand ce rendu nu donne « /fr/jeu ».
 * Comparer sans elle, c'est contrôler ce que cette page décide vraiment — la destination —
 * sans faire dépendre le test d'un réglage qui vit dans next.config.ts.
 */
function destination(element: Element | null): string {
  return (element?.getAttribute('href') ?? '').replace(/\/$/, '');
}

/**
 * L'accueil a un seul rôle dans le cahier des charges (E-01) : lancer la partie et
 * choisir la langue. Il faisait le second et pas le premier — le jeu existait à
 * `/fr/jeu/`, et rien ne l'atteignait. Une page qu'aucun lien ne dessert est une page
 * livrée pour personne, et aucun test ne le voyait parce que `app/` n'était pas lu par
 * la configuration des tests.
 */
describe('Accueil', () => {
  for (const langue of LANGUES) {
    it(`mène au jeu en ${langue}`, async () => {
      await poser(langue);
      const vers = screen.getByTestId('commencer');
      expect(destination(vers)).toBe(`/${langue}/jeu`);
      expect(vers.textContent).toBeTruthy();
    });

    it(`mène aux réglages en ${langue}, où s'efface la partie`, async () => {
      await poser(langue);
      expect(destination(screen.getByTestId('reglages'))).toBe(`/${langue}/reglages`);
    });
  }

  /** La langue reste choisissable depuis l'accueil, c'est l'autre moitié de E-01. */
  it('offre les deux langues', async () => {
    await poser('fr');
    for (const langue of LANGUES) {
      expect(screen.getByText(langue === 'fr' ? 'Français' : 'English')).toBeTruthy();
    }
  });
});
