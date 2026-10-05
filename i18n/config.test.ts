import { describe, expect, it } from 'vitest';
import { choisirLangue, estLangue } from './config';

describe('choisirLangue', () => {
  it('prend la première langue connue, sans tenir compte de la région', () => {
    expect(choisirLangue(['en-US', 'fr'])).toBe('en');
    expect(choisirLangue(['fr-BJ'])).toBe('fr');
  });

  it('saute les langues inconnues', () => {
    expect(choisirLangue(['pt-BR', 'en-GB'])).toBe('en');
  });

  it('retombe sur le français', () => {
    expect(choisirLangue([])).toBe('fr');
    expect(choisirLangue(['yo', 'pt'])).toBe('fr');
  });
});

describe('estLangue', () => {
  it('reconnaît seulement les langues du jeu', () => {
    expect(estLangue('fr')).toBe(true);
    expect(estLangue('pt')).toBe(false);
  });
});
