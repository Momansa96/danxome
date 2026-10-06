import { describe, expect, it } from 'vitest';
import {
  LIMITE_LIBELLE,
  LIMITE_TEXTE,
  validerCartes,
  validerTraductions,
} from './valider';

const bible = new Map([
  ['houegbadja/palais-1645', 'atteste' as const],
  ['houegbadja/recit-1650', 'tradition' as const],
  ['houegbadja/dispute', 'debattu' as const],
]);

const contexte = { fichier: 'content/fr/houegbadja.json', regne: 'houegbadja', saisons: 36, bible };

/** Une carte minimale et valide, qu'on abîme champ par champ. */
function carte(modifications: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'houegbadja/c-1',
    regne: 'houegbadja',
    type: 'cour',
    conseiller: 'Le Migan',
    texte: 'Les anciens demandent que la cour tranche avant les pluies.',
    gauche: { libelle: 'Trancher', effets: { cour: 10 } },
    droite: { libelle: 'Attendre', effets: { cour: -5, greniers: 5 } },
    verso: { statut: 'invente', texte: 'Scène de cour, sans fait daté.' },
    ...modifications,
  };
}

function problemes(cartes: unknown[]): string[] {
  return validerCartes(cartes, contexte).map((probleme) => probleme.quoi);
}

describe('validerCartes', () => {
  it('accepte une carte correcte', () => {
    expect(validerCartes([carte()], contexte)).toEqual([]);
  });

  it('refuse un fichier qui n est pas une liste', () => {
    expect(validerCartes({ cartes: [] }, contexte)).toHaveLength(1);
  });

  describe('les longueurs du cahier', () => {
    it(`refuse un texte de plus de ${LIMITE_TEXTE} caractères`, () => {
      expect(problemes([carte({ texte: 'a'.repeat(LIMITE_TEXTE + 1) })])).toHaveLength(1);
      expect(problemes([carte({ texte: 'a'.repeat(LIMITE_TEXTE) })])).toEqual([]);
    });

    it(`refuse un libellé de plus de ${LIMITE_LIBELLE} caractères`, () => {
      const gauche = { libelle: 'a'.repeat(LIMITE_LIBELLE + 1), effets: { cour: 5 } };
      expect(problemes([carte({ gauche })])).toHaveLength(1);
    });

    /** Un accent n'est pas deux caractères à l'écran : la mesure se fait en graphèmes. */
    it('compte une lettre accentuée pour un caractère', () => {
      const texte = 'é'.repeat(LIMITE_TEXTE);
      expect(problemes([carte({ texte })])).toEqual([]);
    });
  });

  describe('la source historique', () => {
    it('refuse un verso attesté sans source', () => {
      const verso = { statut: 'atteste', texte: 'Fait daté.' };
      expect(problemes([carte({ verso })])).toHaveLength(1);
    });

    it('refuse un verso de tradition sans source', () => {
      const verso = { statut: 'tradition', texte: 'Ce que la tradition rapporte.' };
      expect(problemes([carte({ verso })])).toHaveLength(1);
    });

    it('refuse une source qui ne correspond à aucune entrée de bible', () => {
      const verso = { statut: 'atteste', texte: 'Fait daté.', source: 'houegbadja/inconnu' };
      expect(problemes([carte({ verso })])).toHaveLength(1);
    });

    it('accepte une source qui existe dans la bible', () => {
      const verso = { statut: 'atteste', texte: 'Fait daté.', source: 'houegbadja/palais-1645' };
      expect(problemes([carte({ verso })])).toEqual([]);
    });

    /** Règle 6 de la section 4 : la carte inventée n'a pas de source, et le verso le dit. */
    it('refuse une carte inventée qui se réclame d une source', () => {
      const verso = { statut: 'invente', texte: 'Scène.', source: 'houegbadja/palais-1645' };
      expect(problemes([carte({ verso })])).toHaveLength(1);
    });

    it('refuse un statut hors des trois admis', () => {
      expect(problemes([carte({ verso: { statut: 'probable', texte: 'T.' } })])).toHaveLength(1);
    });
  });

  describe('les effets', () => {
    it('refuse un pas qui n est pas 5, 10, 15 ou 20', () => {
      expect(problemes([carte({ gauche: { libelle: 'G', effets: { cour: 7 } } })])).toHaveLength(1);
      expect(problemes([carte({ gauche: { libelle: 'G', effets: { cour: -15 } } })])).toEqual([]);
    });

    it('refuse un choix qui ne touche aucun niveau', () => {
      expect(problemes([carte({ gauche: { libelle: 'G', effets: {} } })])).toHaveLength(1);
    });

    it('refuse un choix qui touche plus de trois niveaux', () => {
      const effets = { armee: 5, greniers: 5, tresor: 5, cour: 5 };
      expect(problemes([carte({ gauche: { libelle: 'G', effets } })])).toHaveLength(1);
    });

    it('refuse un niveau qui n existe pas', () => {
      const effets = { fierte: 5 };
      expect(problemes([carte({ gauche: { libelle: 'G', effets } })])).toHaveLength(1);
    });

    it('accepte la Mémoire comme niveau touché', () => {
      expect(problemes([carte({ gauche: { libelle: 'G', effets: { memoire: -10 } } })])).toEqual([]);
    });
  });

  describe('la place dans le règne', () => {
    it('refuse une carte dont le règne ne correspond pas au fichier', () => {
      expect(problemes([carte({ regne: 'agadja' })])).toHaveLength(1);
    });

    it('refuse une carte d histoire sans saison', () => {
      expect(problemes([carte({ type: 'histoire' })])).toHaveLength(1);
    });

    it('refuse une carte de cour qui réclame une saison', () => {
      expect(problemes([carte({ saison: 3 })])).toHaveLength(1);
    });

    it('refuse une saison hors du règne', () => {
      expect(problemes([carte({ type: 'histoire', saison: 36 })])).toHaveLength(1);
      expect(problemes([carte({ type: 'histoire', saison: 35 })])).toEqual([]);
    });

    /** Deux cartes d'histoire à la même saison : l'une ne sortirait jamais. */
    it('refuse deux cartes d histoire à la même saison', () => {
      const cartes = [
        carte({ id: 'a', type: 'histoire', saison: 4 }),
        carte({ id: 'b', type: 'histoire', saison: 4 }),
      ];
      expect(problemes(cartes)).toHaveLength(1);
    });

    it('refuse deux cartes de même identifiant', () => {
      expect(problemes([carte(), carte()])).toHaveLength(1);
    });
  });
});

describe('validerTraductions', () => {
  it('accepte deux langues qui portent les mêmes cartes', () => {
    expect(validerTraductions(['a', 'b'], ['b', 'a'], 'houegbadja')).toEqual([]);
  });

  it('signale une carte présente en français et absente en anglais', () => {
    expect(validerTraductions(['a', 'b'], ['a'], 'houegbadja')).toHaveLength(1);
  });

  it('signale une carte présente en anglais et absente en français', () => {
    expect(validerTraductions(['a'], ['a', 'b'], 'houegbadja')).toHaveLength(1);
  });
});

describe('le glyphe', () => {
  it('accepte une carte sans glyphe : la niche reste nue', () => {
    expect(validerCartes([carte()], contexte)).toEqual([]);
  });

  it('accepte un glyphe qui existe', () => {
    expect(problemes([carte({ glyphe: 'Poisson' })])).toEqual([]);
  });

  /** Sinon l'écran afficherait un trou, et le défaut ne se verrait qu'à l'usage. */
  it('refuse un glyphe qui n existe pas', () => {
    expect(problemes([carte({ glyphe: 'Licorne' })])).toHaveLength(1);
  });
});

/**
 * Le contrôle que la règle 7 de la section 4 confie à une seconde passe humaine, pour la
 * part qu'une machine peut tenir : une carte ne doit pas annoncer plus que sa source.
 *
 * Une carte marquée « attesté » qui cite une entrée « tradition » transforme un récit de
 * famille royale en fait établi, et c'est le verso — donc le joueur — qui porte le
 * mensonge. Rien ne le voyait : le validateur se contentait jusqu'ici de vérifier que
 * l'identifiant existait.
 */
describe('le statut d une carte face à son entrée de bible', () => {
  const avecVerso = (statut: string, source: string) =>
    problemes([carte({ verso: { statut, texte: 'Un verso.', source } })]);

  it('accepte « attesté » quand l entrée est attestée', () => {
    expect(avecVerso('atteste', 'houegbadja/palais-1645')).toEqual([]);
  });

  it('refuse « attesté » quand l entrée n est que tradition', () => {
    expect(avecVerso('atteste', 'houegbadja/recit-1650')).toEqual([
      'carte « attesté » adossée à « houegbadja/recit-1650 », que la bible donne pour tradition',
    ]);
  });

  it('refuse « attesté » quand les sources se contredisent', () => {
    expect(avecVerso('atteste', 'houegbadja/dispute')).toEqual([
      'carte « attesté » adossée à « houegbadja/dispute », que la bible donne pour debattu',
    ]);
  });

  /** La prudence reste permise : une carte peut toujours en dire moins que sa source. */
  it('accepte « tradition » quelle que soit l entrée', () => {
    for (const source of ['houegbadja/palais-1645', 'houegbadja/recit-1650', 'houegbadja/dispute']) {
      expect(avecVerso('tradition', source)).toEqual([]);
    }
  });
});
