import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { jetonsDeCouleur } from '../theme/contraste';
import { CADRE } from './types';

/**
 * Les règles de la section 8 du cahier des charges, appliquées à chaque glyphe.
 *
 * Elles sont vérifiées sur le code source plutôt que sur un rendu : un contour ou un
 * dégradé se voit dans le fichier, et une règle qu'on ne contrôle que de l'œil se perd à
 * la trentième forme. Soixante glyphes sont prévus — personne ne les relira un par un.
 */
const CHARTE = new Set(jetonsDeCouleur(readFileSync('app/globals.css', 'utf8')).keys());

const FICHIERS = readdirSync('glyphs')
  .filter((nom) => nom.endsWith('.tsx'))
  .sort();

function source(nom: string): string {
  return readFileSync(`glyphs/${nom}`, 'utf8');
}

/** Les couleurs employées par un glyphe, dans l'ordre où elles apparaissent. */
function couleurs(texte: string): string[] {
  return [...texte.matchAll(/fill="var\(--([a-z-]+)\)"/g)].map((trouve) => trouve[1] ?? '');
}

describe('les glyphes existent', () => {
  it('sont au moins vingt', () => {
    expect(FICHIERS.length).toBeGreaterThanOrEqual(20);
  });
});

describe.each(FICHIERS)('%s', (nom) => {
  const texte = source(nom);

  /** « Aplats de couleur, sans contour ni dégradé. » */
  it('ne porte aucun contour', () => {
    expect(texte).not.toMatch(/\bstroke[-=]/);
  });

  it('ne porte aucun dégradé', () => {
    expect(texte.toLowerCase()).not.toContain('gradient');
  });

  /** « Trois couleurs au plus par glyphe. » */
  it('emploie trois couleurs au plus', () => {
    expect([...new Set(couleurs(texte))].length).toBeLessThanOrEqual(3);
  });

  /**
   * Aucune couleur en dur : un glyphe qui porte son propre hexadécimal échappe à la charte
   * et au test de contraste, et personne ne s'en aperçoit avant de le voir à l'écran.
   */
  it('ne prend ses couleurs que dans la charte', () => {
    expect(texte).not.toMatch(/fill="#/);
    for (const couleur of couleurs(texte)) {
      expect(CHARTE.has(couleur), `${nom} emploie « ${couleur} », absent de la charte`).toBe(true);
    }
  });

  it('emploie au moins une couleur', () => {
    expect(couleurs(texte).length).toBeGreaterThan(0);
  });

  /** Sans cadre commun, deux glyphes côte à côte ne s'alignent pas. */
  it('partage le cadre commun', () => {
    expect(texte).toContain('viewBox={CADRE}');
  });

  /** Muet par défaut : dans une carte, c'est le texte qui porte le sens. */
  it('se tait quand aucun titre ne lui est donné', () => {
    expect(texte).toContain("'aria-hidden': true");
  });
});

describe('le cadre commun', () => {
  it('est carré, pour que les glyphes se composent entre eux', () => {
    const [x, y, largeur, hauteur] = CADRE.split(' ').map(Number);
    expect([x, y]).toEqual([0, 0]);
    expect(largeur).toBe(hauteur);
  });
});

/**
 * Un glyphe que personne ne peut citer n'existe pas : il ne s'affichera jamais, et il
 * donnera l'illusion d'un dessin livré. Le registre doit donc suivre le dossier.
 */
describe('le registre', () => {
  it('contient exactement les glyphes du dossier', async () => {
    const { NOMS_DE_GLYPHES } = await import('./index');
    const dansLeDossier = FICHIERS.map((nom) => nom.replace(/\.tsx$/, '')).sort();
    expect([...NOMS_DE_GLYPHES].sort()).toEqual(dansLeDossier);
  });
});
