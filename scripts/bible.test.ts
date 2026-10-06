import { describe, expect, it } from 'vitest';
import { BIBLE_ILLISIBLE, identifiants, lireFiche } from './bible';

const fiche = `# Houégbadja

Quelques mots d'introduction, hors bloc, que le lecteur ignore.

\`\`\`yaml
- id: houegbadja/palais-1645
  enonce: Houégbadja fait élever le premier palais d'Abomey.
  statut: tradition        # atteste | tradition | debattu
  source: référence, page à relever
  variante: null
  verifie_par: null
\`\`\`

\`\`\`yaml
- id: houegbadja/jarre-percee
  enonce: La jarre percée devient l'emblème du royaume.
  statut: debattu
  source: hors référence, à nommer
  variante: Une autre tradition l'attribue à Dakodonou.
  verifie_par: null
\`\`\`
`;

describe('lireFiche', () => {
  it('lit toutes les entrées de tous les blocs de la fiche', () => {
    const entrees = lireFiche(fiche, 'houegbadja.md');
    expect(entrees).toHaveLength(2);
    expect(entrees[0]?.id).toBe('houegbadja/palais-1645');
    expect(entrees[1]?.statut).toBe('debattu');
  });

  it('retire le commentaire de fin de ligne sans toucher à la valeur', () => {
    expect(lireFiche(fiche, 'f.md')[0]?.statut).toBe('tradition');
  });

  it('rend null pour un champ à null, et le texte sinon', () => {
    const entrees = lireFiche(fiche, 'f.md');
    expect(entrees[0]?.variante).toBeNull();
    expect(entrees[1]?.variante).toBe("Une autre tradition l'attribue à Dakodonou.");
  });

  it('ne lit rien dans une fiche sans bloc', () => {
    expect(lireFiche('# Vide\n\nRien.\n', 'f.md')).toEqual([]);
  });

  /**
   * La bible est la seule source de vérité historique du jeu (D-07). Un lecteur
   * permissif qui devine ferait passer une entrée mal écrite pour une entrée valide, et
   * une carte citerait alors une source qui ne dit pas ce qu'elle prétend. Tout ce qui
   * n'est pas exactement la forme documentée est refusé, bruyamment.
   */
  describe('refuse ce qui ne suit pas la forme documentée', () => {
    function bloc(corps: string) {
      return '```yaml\n' + corps + '\n```\n';
    }

    it('un champ inconnu', () => {
      const corps = '- id: a/b\n  enonce: E.\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null\n  humeur: bonne';
      expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('un champ obligatoire absent', () => {
      const corps = '- id: a/b\n  enonce: E.\n  statut: atteste\n  variante: null\n  verifie_par: null';
      expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('un statut hors des trois admis', () => {
      const corps = '- id: a/b\n  enonce: E.\n  statut: probable\n  source: S\n  variante: null\n  verifie_par: null';
      expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('une ligne qui n est ni une entrée ni un champ', () => {
      const corps = '- id: a/b\n  enonce: E.\n  et puis ceci\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null';
      expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('un champ posé avant la première entrée', () => {
      expect(() => lireFiche(bloc('  statut: atteste'), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('une valeur vide', () => {
      const corps = '- id: a/b\n  enonce:\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null';
      expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('deux entrées de même identifiant dans la même fiche', () => {
      const une = '- id: a/b\n  enonce: E.\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null';
      expect(() => lireFiche(bloc(une + '\n' + une), 'f.md')).toThrow(BIBLE_ILLISIBLE);
    });

    it('nomme le fichier et la ligne dans le message', () => {
      const corps = '- id: a/b\n  humeur: bonne';
      expect(() => lireFiche(bloc(corps), 'houegbadja.md')).toThrow(/houegbadja\.md[\s\S]*ligne 3/);
    });
  });
});

describe('le champ note, facultatif', () => {
  function bloc(corps: string) {
    return '```yaml\n' + corps + '\n```\n';
  }

  const SANS_NOTE = '- id: a/b\n  enonce: E.\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null';

  it('accepte une entrée sans note', () => {
    expect(lireFiche(bloc(SANS_NOTE), 'f.md')[0]?.note).toBeNull();
  });

  it('lit la note quand elle est là', () => {
    const corps = SANS_NOTE + '\n  note: Page estimée, à confirmer.';
    expect(lireFiche(bloc(corps), 'f.md')[0]?.note).toBe('Page estimée, à confirmer.');
  });

  it('accepte une note explicitement nulle', () => {
    expect(lireFiche(bloc(SANS_NOTE + '\n  note: null'), 'f.md')[0]?.note).toBeNull();
  });
});

/**
 * Règle du README de la bible : un statut « debattu » dit que les sources se
 * contredisent. Sans la version concurrente, l'entrée annonce un désaccord qu'elle ne
 * montre pas, et le carnet du joueur n'a rien à afficher.
 */
describe('la variante d une entrée débattue', () => {
  function bloc(corps: string) {
    return '```yaml\n' + corps + '\n```\n';
  }

  it('refuse un statut debattu sans variante', () => {
    const corps = '- id: a/b\n  enonce: E.\n  statut: debattu\n  source: S\n  variante: null\n  verifie_par: null';
    expect(() => lireFiche(bloc(corps), 'f.md')).toThrow(BIBLE_ILLISIBLE);
  });

  it('accepte un statut debattu qui porte sa variante', () => {
    const corps = '- id: a/b\n  enonce: E.\n  statut: debattu\n  source: S\n  variante: L autre version.\n  verifie_par: null';
    expect(lireFiche(bloc(corps), 'f.md')).toHaveLength(1);
  });

  it('laisse une entrée attestée sans variante', () => {
    const corps = '- id: a/b\n  enonce: E.\n  statut: atteste\n  source: S\n  variante: null\n  verifie_par: null';
    expect(lireFiche(bloc(corps), 'f.md')).toHaveLength(1);
  });
});

describe('identifiants', () => {
  it('rassemble les identifiants de plusieurs fiches', () => {
    expect(identifiants(lireFiche(fiche, 'f.md'))).toEqual(
      new Set(['houegbadja/palais-1645', 'houegbadja/jarre-percee']),
    );
  });
});
