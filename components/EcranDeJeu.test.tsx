// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { choix, histoire } from '../engine/fixtures';
import type { Regne } from '../engine/paquet';
import { EcranDeJeu } from './EcranDeJeu';

afterEach(cleanup);

const LARGEUR_CARTE = 300;

/** Un règne court, pour qu'un test puisse le jouer en entier. */
const regne: Regne = {
  id: 'essai',
  saisons: 3,
  cartes: [
    histoire('h-0', 0, {
      conseiller: 'Le Gaou, chef de guerre',
      texte: "Les envoyés d'Oyo attendent le tribut de l'année.",
      gauche: choix('Payer le tribut', { tresor: -10 }),
      droite: choix('Refuser le tribut', { armee: -15, ancetres: 10 }, 'tribut_refuse'),
    }),
    histoire('h-1', 1, { gauche: choix('Un', { cour: 5 }), droite: choix('Deux', { cour: -5 }) }),
    histoire('h-2', 2, { gauche: choix('Trois', { cour: 5 }), droite: choix('Quatre', { cour: -5 }) }),
  ],
};

function poser(proprietes: Partial<Parameters<typeof EcranDeJeu>[0]> = {}) {
  return render(<EcranDeJeu regne={regne} nom="Ghézo" langue="fr" graine={7} {...proprietes} />);
}

/** Un glissement : on appuie, on déplace de `pixels`, on relâche. */
function glisser(pixels: number) {
  const carte = screen.getByTestId('carte');
  fireEvent.pointerDown(carte, { clientX: 0, pointerId: 1 });
  fireEvent.pointerMove(carte, { clientX: pixels, pointerId: 1 });
  fireEvent.pointerUp(carte, { clientX: pixels, pointerId: 1 });
}

describe('EcranDeJeu', () => {
  it('montre le règne, la saison, le conseiller et la parole', () => {
    poser();
    expect(screen.getByText('Ghézo')).toBeTruthy();
    expect(screen.getByText('saison 1 sur 3')).toBeTruthy();
    expect(screen.getByText('Le Gaou, chef de guerre')).toBeTruthy();
    expect(screen.getByText(/Les envoyés d'Oyo/)).toBeTruthy();
  });

  it('montre les cinq niveaux de la jarre, lisibles par un lecteur d écran', () => {
    poser();
    for (const lu of ['Armée : 50 sur 100', 'Greniers : 50 sur 100', 'Trésor : 50 sur 100', 'Cour : 50 sur 100', 'Ancêtres : 50 sur 100']) {
      expect(screen.getByLabelText(lu)).toBeTruthy();
    }
  });

  /** Accessibilité, section 8 : chaque glissement a son bouton équivalent. */
  it('offre un bouton par choix, en plus du glissement', () => {
    poser();
    expect(screen.getByRole('button', { name: 'Payer le tribut' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Refuser le tribut' })).toBeTruthy();
  });

  it('applique le choix du bouton et avance la saison', () => {
    poser();
    fireEvent.click(screen.getByRole('button', { name: 'Payer le tribut' }));
    expect(screen.getByLabelText('Trésor : 40 sur 100')).toBeTruthy();
    expect(screen.getByText('saison 2 sur 3')).toBeTruthy();
  });

  it('joue le choix de droite quand on glisse vers la droite', () => {
    poser();
    glisser(LARGEUR_CARTE);
    expect(screen.getByLabelText('Armée : 35 sur 100')).toBeTruthy();
    expect(screen.getByLabelText('Ancêtres : 60 sur 100')).toBeTruthy();
  });

  it('joue le choix de gauche quand on glisse vers la gauche', () => {
    poser();
    glisser(-LARGEUR_CARTE);
    expect(screen.getByLabelText('Trésor : 40 sur 100')).toBeTruthy();
  });

  it('ne joue rien quand le glissement est trop court', () => {
    poser();
    glisser(8);
    expect(screen.getByText('saison 1 sur 3')).toBeTruthy();
  });

  /**
   * Section 5 : pendant le glissement, un point jaune signale les niveaux que le choix
   * fera bouger, sans dire dans quel sens. Le sens est précisément ce qu'il ne faut pas
   * annoncer, donc le repère est le même à la hausse et à la baisse.
   */
  describe('le repère des niveaux qui vont bouger', () => {
    it('ne montre rien au repos', () => {
      poser();
      expect(screen.queryAllByTestId('bougera')).toHaveLength(0);
    });

    it('marque les niveaux touchés pendant le glissement, et eux seuls', () => {
      poser();
      const carte = screen.getByTestId('carte');
      fireEvent.pointerDown(carte, { clientX: 0, pointerId: 1 });
      fireEvent.pointerMove(carte, { clientX: 120, pointerId: 1 });
      // Le choix de droite touche l'Armée et les Ancêtres : deux repères, pas cinq.
      expect(screen.queryAllByTestId('bougera')).toHaveLength(2);
    });

    it('disparaît quand on relâche sans aller au bout', () => {
      poser();
      const carte = screen.getByTestId('carte');
      fireEvent.pointerDown(carte, { clientX: 0, pointerId: 1 });
      fireEvent.pointerMove(carte, { clientX: 120, pointerId: 1 });
      fireEvent.pointerUp(carte, { clientX: 8, pointerId: 1 });
      expect(screen.queryAllByTestId('bougera')).toHaveLength(0);
    });
  });

  describe('la fin du règne', () => {
    it('joue un règne entier et annonce la fin accomplie', () => {
      poser();
      for (let saison = 0; saison < regne.saisons; saison += 1) {
        const boutons = screen.getAllByTestId('choix');
        fireEvent.click(boutons[0] as HTMLElement);
      }
      expect(screen.getByText('Règne accompli')).toBeTruthy();
      expect(screen.queryAllByTestId('choix')).toHaveLength(0);
      // Le compteur ne doit pas déborder : « saison 4 sur 3 » n'existe pas.
      expect(screen.queryByText(/saison \d+ sur 3/)).toBeNull();
    });

    it('annonce la fin brisée quand un niveau tombe à 0', () => {
      const niveaux = { armee: 50, greniers: 50, tresor: 10, cour: 50, ancetres: 50 };
      poser({ depart: { niveaux } });
      fireEvent.click(screen.getByRole('button', { name: 'Payer le tribut' }));
      expect(screen.getByText('Règne brisé')).toBeTruthy();
    });
  });

  it('parle anglais quand la langue est en', () => {
    poser({ langue: 'en' });
    expect(screen.getByText('season 1 of 3')).toBeTruthy();
    expect(screen.getByLabelText('Army: 50 out of 100')).toBeTruthy();
  });
});
