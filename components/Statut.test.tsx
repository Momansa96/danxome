// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Statut } from './Statut';

afterEach(cleanup);

/**
 * La règle de la section 8 tient en une phrase : la couleur seule ne porte jamais
 * l'information. Ces tests la vérifient plutôt que de lui faire confiance — c'est
 * exactement le genre de règle qu'une refonte visuelle emporte sans y penser.
 */
describe('Statut', () => {
  it('écrit le mot, pour les trois statuts', () => {
    render(<Statut statut="atteste" langue="fr" />);
    expect(screen.getByText('Attesté')).toBeTruthy();
    cleanup();

    render(<Statut statut="tradition" langue="fr" />);
    expect(screen.getByText('Tradition')).toBeTruthy();
    cleanup();

    render(<Statut statut="invente" langue="fr" />);
    expect(screen.getByText('Inventé')).toBeTruthy();
  });

  it('traduit le mot', () => {
    render(<Statut statut="atteste" langue="en" />);
    expect(screen.getByText('Attested')).toBeTruthy();
  });

  /** Le carré redit ce que le mot dit déjà : l'annoncer serait du bruit. */
  it('cache le carré de couleur au lecteur d écran', () => {
    const { container } = render(<Statut statut="invente" langue="fr" />);
    const carre = container.querySelector('.statut-carre');
    expect(carre?.getAttribute('aria-hidden')).toBe('true');
  });

  /** Si le mot disparaissait, il ne resterait que la couleur — ce que la charte interdit. */
  it('ne laisse jamais la couleur seule', () => {
    for (const statut of ['atteste', 'tradition', 'invente'] as const) {
      const { container } = render(<Statut statut={statut} langue="fr" />);
      expect(container.textContent?.trim().length ?? 0).toBeGreaterThan(0);
      cleanup();
    }
  });
});
