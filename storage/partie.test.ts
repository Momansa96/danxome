import { beforeEach, describe, expect, it } from 'vitest';
import { etatInitial } from '../engine/jouer';
import type { Regne } from '../engine/paquet';
import { CLE, VERSION, effacer, lire, ecrire } from './partie';

const regne: Regne = { id: 'houegbadja', saisons: 36, cartes: [] };

/** Un magasin en mémoire : les tests ne dépendent pas d'un navigateur. */
function magasin(contenu: Record<string, string> = {}): Storage {
  const donnees = new Map(Object.entries(contenu));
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

/** Un magasin qui refuse de répondre, comme en navigation privée. */
function magasinMuet(): Storage {
  const refuser = () => {
    throw new DOMException('refusé', 'SecurityError');
  };
  return {
    length: 0,
    clear: refuser,
    getItem: refuser,
    key: refuser,
    removeItem: refuser,
    setItem: refuser,
  };
}

let partie: ReturnType<typeof etatInitial>;

beforeEach(() => {
  partie = etatInitial(regne, { graine: 42 });
});

describe('ecrire et lire', () => {
  it('rend la partie telle qu elle a été rangée', () => {
    const ou = magasin();
    ecrire(ou, partie);
    expect(lire(ou)).toEqual(partie);
  });

  it('range sous la clé versionnée du cahier', () => {
    const ou = magasin();
    ecrire(ou, partie);
    expect(ou.getItem(CLE)).toBeTruthy();
    expect(CLE).toBe(`danxome:v${VERSION}`);
  });

  it('ne rend rien quand rien n a été rangé', () => {
    expect(lire(magasin())).toBeNull();
  });
});

describe('ce qui ne doit pas se produire', () => {
  it('ne plante pas sur un contenu illisible', () => {
    expect(lire(magasin({ [CLE]: 'ceci n est pas du JSON' }))).toBeNull();
  });

  /**
   * Le cas qui justifie la clé versionnée. Une partie écrite par une version antérieure
   * n'a pas la même forme ; la lire à moitié fusionnerait deux parties et rendrait un
   * état impossible — des niveaux d'une version, des marques d'une autre.
   */
  it('ignore une partie rangée par une version antérieure', () => {
    const ancienne = JSON.stringify({ regne: 'houegbadja', saison: 12, niveaux: { armee: 40 } });
    const ou = magasin({ 'danxome:v0': ancienne });
    expect(lire(ou)).toBeNull();
    expect(ou.getItem('danxome:v0')).toBe(ancienne);
  });

  it('refuse une sauvegarde qui annonce une autre version', () => {
    const contenu = JSON.stringify({ version: VERSION + 1, etat: partie });
    expect(lire(magasin({ [CLE]: contenu }))).toBeNull();
  });

  it('refuse un état incomplet au lieu de le compléter', () => {
    const contenu = JSON.stringify({ version: VERSION, etat: { regne: 'houegbadja', saison: 3 } });
    expect(lire(magasin({ [CLE]: contenu }))).toBeNull();
  });

  it('refuse un état dont un niveau manque', () => {
    const ampute = { ...partie, niveaux: { armee: 50, greniers: 50, tresor: 50, cour: 50 } };
    const contenu = JSON.stringify({ version: VERSION, etat: ampute });
    expect(lire(magasin({ [CLE]: contenu }))).toBeNull();
  });

  /** Navigation privée, stockage bloqué : le jeu continue sans sauvegarde. */
  it('ne plante pas quand le magasin refuse de répondre', () => {
    expect(lire(magasinMuet())).toBeNull();
    expect(() => ecrire(magasinMuet(), partie)).not.toThrow();
    expect(() => effacer(magasinMuet())).not.toThrow();
  });

  it('ne plante pas quand il n y a pas de magasin du tout', () => {
    expect(lire(null)).toBeNull();
    expect(() => ecrire(null, partie)).not.toThrow();
  });
});

describe('effacer', () => {
  it('retire la partie', () => {
    const ou = magasin();
    ecrire(ou, partie);
    effacer(ou);
    expect(lire(ou)).toBeNull();
  });

  it('ne touche à aucune autre clé du navigateur', () => {
    const ou = magasin({ 'autre-site': 'à garder' });
    ecrire(ou, partie);
    effacer(ou);
    expect(ou.getItem('autre-site')).toBe('à garder');
  });
});
