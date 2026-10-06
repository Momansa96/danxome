// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { choix, histoire } from '../engine/fixtures';
import { etatInitial } from '../engine/jouer';
import type { Regne } from '../engine/paquet';
import { ecrire, lire } from '../storage/partie';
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

/**
 * `magasin: null` par défaut : sans lui, chaque test écrirait dans le localStorage que
 * jsdom partage entre eux, et la partie de l'un reprendrait dans le suivant.
 */
function poser(proprietes: Partial<Parameters<typeof EcranDeJeu>[0]> = {}) {
  return render(
    <EcranDeJeu regne={regne} nom="Ghézo" langue="fr" graine={7} magasin={null} {...proprietes} />,
  );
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

/** Un magasin en mémoire : le test ne dépend pas du localStorage de jsdom. */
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

/**
 * Règle 6 de la section 4 : une carte inventée n'a pas de source, et le verso le dit au
 * joueur. Le verso n'existe pas encore, et le jeu est pourtant en ligne : tant qu'aucune
 * carte du règne n'affirme quoi que ce soit d'historique, l'écran le dit lui-même.
 *
 * L'avertissement se déduit du contenu et non d'un drapeau : il disparaîtra tout seul le
 * jour où une carte attestée entrera dans le paquet, sans que personne ait à y penser.
 */
describe("l'avertissement des scènes inventées", () => {
  it('se montre quand toutes les cartes du règne sont inventées', () => {
    poser();
    expect(screen.getByTestId('tout-invente')).toBeTruthy();
    expect(screen.getByText(/Le jeu n'affirme encore rien d'historique/)).toBeTruthy();
  });

  it('disparaît dès qu une seule carte est attestée', () => {
    const avecAtteste: Regne = {
      ...regne,
      cartes: [
        ...regne.cartes.slice(1),
        histoire('h-0', 0, {
          gauche: choix('Payer le tribut'),
          droite: choix('Refuser le tribut'),
          verso: { statut: 'atteste', texte: 'Fait daté.', source: 'houegbadja/regne' },
        }),
      ],
    };
    poser({ regne: avecAtteste });
    expect(screen.queryByTestId('tout-invente')).toBeNull();
  });

  it('se tait une fois le règne fini', () => {
    poser();
    for (let saison = 0; saison < regne.saisons; saison += 1) {
      fireEvent.click(screen.getAllByTestId('choix')[0] as HTMLElement);
    }
    expect(screen.queryByTestId('tout-invente')).toBeNull();
  });
});

describe('la sauvegarde', () => {
  it('range la partie après chaque choix', () => {
    const ou = magasin();
    poser({ magasin: ou });
    fireEvent.click(screen.getByRole('button', { name: 'Payer le tribut' }));
    expect(lire(ou)?.saison).toBe(1);
  });

  it('reprend la partie rangée pour ce règne', () => {
    const ou = magasin();
    ecrire(ou, {
      ...etatInitial(regne, { graine: 7 }),
      saison: 1,
      choix: ['g'],
      cartesJouees: ['h-0'],
    });
    poser({ magasin: ou });
    expect(screen.getByText('saison 2 sur 3')).toBeTruthy();
  });

  /** Reprendre la partie d'un autre règne mélangerait deux parties en une seule. */
  it('ignore une partie rangée pour un autre règne', () => {
    const ou = magasin();
    ecrire(ou, { ...etatInitial(regne, { graine: 7 }), regne: 'agadja', saison: 2 });
    poser({ magasin: ou });
    expect(screen.getByText('saison 1 sur 3')).toBeTruthy();
  });

  it('démarre une partie neuve quand rien n est rangé', () => {
    poser({ magasin: magasin() });
    expect(screen.getByText('saison 1 sur 3')).toBeTruthy();
  });

  it('joue sans sauvegarde quand le magasin est refusé', () => {
    poser({ magasin: null });
    fireEvent.click(screen.getByRole('button', { name: 'Payer le tribut' }));
    expect(screen.getByText('saison 2 sur 3')).toBeTruthy();
  });
});

describe('le tutoriel', () => {
  const long: Regne = {
    ...regne,
    saisons: 6,
    cartes: [...regne.cartes, histoire('h-3', 3), histoire('h-4', 4), histoire('h-5', 5)],
  };

  it('donne un indice différent à chacune des trois premières saisons', () => {
    poser({ regne: long, magasin: null });
    expect(screen.getByText(/Fais glisser la carte/)).toBeTruthy();
    fireEvent.click(screen.getAllByTestId('choix')[0] as HTMLElement);
    expect(screen.getByText(/la jarre : cinq niveaux/)).toBeTruthy();
    fireEvent.click(screen.getAllByTestId('choix')[0] as HTMLElement);
    expect(screen.getByText(/Retourne la carte/)).toBeTruthy();
  });

  it('se tait passé la troisième saison', () => {
    poser({ regne: long, magasin: null });
    for (let saison = 0; saison < 3; saison += 1) {
      fireEvent.click(screen.getAllByTestId('choix')[0] as HTMLElement);
    }
    expect(screen.queryByTestId('tutoriel')).toBeNull();
  });
});
