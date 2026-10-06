import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SEUIL_TEXTE_COURANT, contraste, jetonsDeCouleur, lireHexadecimal } from './contraste';

const CHARTE = jetonsDeCouleur(readFileSync('app/globals.css', 'utf8'));

function mesurer(premier: string, second: string): number {
  const a = CHARTE.get(premier);
  const b = CHARTE.get(second);
  if (a === undefined || b === undefined) {
    throw new Error(`jeton absent de la charte : ${a === undefined ? premier : second}`);
  }
  return contraste(a, b);
}

/** Seuil des WCAG pour un élément graphique porteur d'information. */
const SEUIL_GRAPHIQUE = 3;

describe('la mesure elle-même', () => {
  it('rend 21 pour du noir sur du blanc', () => {
    expect(contraste(lireHexadecimal('#000'), lireHexadecimal('#ffffff'))).toBe(21);
  });

  it('rend 1 pour une couleur contre elle-même', () => {
    expect(contraste(lireHexadecimal('#9a3f1f'), lireHexadecimal('#9a3f1f'))).toBe(1);
  });

  it('refuse ce qui n est pas une couleur', () => {
    expect(() => lireHexadecimal('latérite')).toThrow('CHARTE_COULEUR_ILLISIBLE');
  });
});

/**
 * Les huit rapports annoncés par la section 8 du cahier des charges.
 *
 * Ils sont vérifiés et non recopiés : les couleurs se lisent dans `app/globals.css`, et ce
 * test tombe si l'une d'elles change sans que la table du cahier suive. C'est la seule
 * façon d'empêcher la charte écrite et la charte appliquée de diverger en silence.
 */
describe('la table du cahier des charges', () => {
  const annonces: [string, string, number][] = [
    ['encre', 'kaolin', 15],
    ['kaolin', 'noir', 17.4],
    ['noir', 'jaune', 11.3],
    ['kaolin', 'ombre', 8.9],
    ['kaolin', 'laterite', 5.6],
    ['encre', 'argile', 5.1],
    ['kaolin', 'rouge', 4.6],
    ['jaune', 'laterite', 3.6],
  ];

  for (const [premier, second, attendu] of annonces) {
    it(`${premier} sur ${second} vaut ${attendu}`, () => {
      expect(mesurer(premier, second)).toBe(attendu);
    });
  }
});

describe('ce que la charte autorise', () => {
  const texteCourant: [string, string][] = [
    ['encre', 'kaolin'],
    ['kaolin', 'noir'],
    ['noir', 'jaune'],
    ['kaolin', 'ombre'],
    ['kaolin', 'laterite'],
    ['encre', 'argile'],
    ['kaolin', 'rouge'],
    ['kaolin', 'niche'],
  ];

  for (const [premier, second] of texteCourant) {
    it(`${premier} sur ${second} passe le seuil du texte courant`, () => {
      expect(mesurer(premier, second)).toBeGreaterThanOrEqual(SEUIL_TEXTE_COURANT);
    });
  }

  /**
   * Le seul couple que le cahier interdit explicitement au texte courant. Ce test ne
   * demande pas qu'il reste mauvais : il constate qu'il l'est, pour que la règle
   * « formes et gros titres seulement » garde sa raison d'être écrite quelque part.
   */
  it('jaune sur latérite reste sous le seuil, d où son interdiction au texte courant', () => {
    expect(mesurer('jaune', 'laterite')).toBeLessThan(SEUIL_TEXTE_COURANT);
  });
});

/**
 * La jarre est l'information principale du jeu : si le joueur ne voit pas monter l'eau, il
 * ne peut pas décider. Son niveau est donc un élément graphique porteur d'information, au
 * sens des WCAG, et relève du seuil de 3.
 *
 * L'eau indigo dans son puits n'y suffit pas : les deux sont sombres. C'est pour cela que
 * la surface de l'eau porte une ligne de kaolin — elle, lisible contre le puits vide comme
 * contre l'eau, dans l'état normal comme en alerte. Retirer cette ligne en la croyant
 * décorative rendrait la jarre illisible pour une partie des joueurs.
 */
describe('la lisibilité du niveau dans la jarre', () => {
  for (const fond of ['puits', 'indigo', 'rouge']) {
    it(`la ligne de surface se voit sur ${fond}`, () => {
      expect(mesurer('kaolin', fond)).toBeGreaterThanOrEqual(SEUIL_GRAPHIQUE);
    });
  }

  it('le puits se détache du bandeau d argile', () => {
    expect(mesurer('puits', 'argile')).toBeGreaterThanOrEqual(SEUIL_GRAPHIQUE);
  });
});

describe('la charte est complète', () => {
  it('porte les onze couleurs nommées', () => {
    const attendues = [
      'laterite', 'ombre', 'argile', 'kaolin', 'encre',
      'noir', 'indigo', 'rouge', 'jaune', 'niche', 'puits',
    ];
    expect([...CHARTE.keys()].sort()).toEqual([...attendues].sort());
  });
});
