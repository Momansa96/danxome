// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { etatInitial } from '../engine/jouer';
import type { Regne } from '../engine/paquet';
import { ecrire, lire } from '../storage/partie';
import { EffacerMaPartie } from './EffacerMaPartie';

afterEach(cleanup);

const regne: Regne = { id: 'houegbadja', saisons: 36, cartes: [] };

function magasin(): Storage {
  const donnees = new Map<string, string>();
  return {
    get length() {
      return donnees.size;
    },
    clear: () => donnees.clear(),
    getItem: (cle) => donnees.get(cle) ?? null,
    key: (index) => [...donnees.keys()][index] ?? null,
    removeItem: (cle) => donnees.delete(cle),
    setItem: (cle, valeur) => void donnees.set(cle, valeur),
  };
}

describe('EffacerMaPartie', () => {
  it('avertit avant, puisque la partie effacée ne se récupère pas', () => {
    render(<EffacerMaPartie langue="fr" magasin={magasin()} />);
    expect(screen.getByText(/Ta partie en cours sera perdue/)).toBeTruthy();
  });

  it('efface réellement la partie rangée', () => {
    const ou = magasin();
    ecrire(ou, etatInitial(regne, { graine: 7 }));
    render(<EffacerMaPartie langue="fr" magasin={ou} />);
    fireEvent.click(screen.getByRole('button', { name: 'Effacer ma partie' }));
    expect(lire(ou)).toBeNull();
  });

  /** Ne jamais confirmer au joueur ce qui n'a pas eu lieu. */
  it('ne dit « effacée » qu après l avoir fait', () => {
    render(<EffacerMaPartie langue="fr" magasin={magasin()} />);
    expect(screen.queryByText('Partie effacée.')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Effacer ma partie' }));
    expect(screen.getByText('Partie effacée.')).toBeTruthy();
  });

  it('parle anglais quand la langue est en', () => {
    render(<EffacerMaPartie langue="en" magasin={magasin()} />);
    expect(screen.getByRole('button', { name: 'Erase my game' })).toBeTruthy();
  });
});
