/**
 * La porte du contenu réel.
 *
 * Les tests de scripts/valider.test.ts prouvent que les règles sont justes ; celui-ci
 * les applique aux fichiers du dépôt, à chaque commit poussé. Tant qu'aucune carte n'est
 * écrite, il ne contrôle que les fiches de bible et la liste des lieux — il ne prétend
 * donc rien sur un contenu qui n'existe pas encore, et il mordra dès la première carte.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { TOUS_LES_REGNES } from '../engine/regnes';
import { identifiants, lireFiche, statutsDeBible, type Entree } from '../scripts/bible';
import { validerCartes, validerTraductions } from '../scripts/valider';

const RACINE = fileURLToPath(new URL('..', import.meta.url));
const LANGUES = ['fr', 'en'] as const;

/** Les fiches de règne, c'est-à-dire tout le dossier sauf sa documentation. */
function fichesDeBible(): string[] {
  const dossier = `${RACINE}bible`;
  return readdirSync(dossier)
    .filter((nom) => nom.endsWith('.md') && !nom.startsWith('_') && nom !== 'README.md')
    .sort();
}

function lireBible(): Entree[] {
  return fichesDeBible().flatMap((nom) =>
    lireFiche(readFileSync(`${RACINE}bible/${nom}`, 'utf8'), nom),
  );
}

function cheminDesCartes(langue: string, regne: string): string {
  return `${RACINE}content/${langue}/${regne}.json`;
}

describe('la bible', () => {
  it('se lit entièrement, sans entrée hors forme', () => {
    expect(() => lireBible()).not.toThrow();
  });

  it('ne porte pas deux fois le même identifiant, même à travers deux fiches', () => {
    const entrees = lireBible();
    expect(identifiants(entrees).size).toBe(entrees.length);
  });

  /**
   * Sans ce contrôle, une fiche que le lecteur traverse sans rien y trouver passerait les
   * deux tests ci-dessus : zéro entrée n'a ni doublon ni défaut de forme. Une fiche
   * présente mais muette est pourtant exactement ce qui ferait croire le contenu sourcé.
   */
  it('chaque fiche présente porte au moins une entrée', () => {
    for (const nom of fichesDeBible()) {
      const entrees = lireFiche(readFileSync(`${RACINE}bible/${nom}`, 'utf8'), nom);
      expect(entrees.length, `${nom} ne porte aucune entrée`).toBeGreaterThan(0);
    }
  });

  it('chaque entrée nomme sa source', () => {
    for (const entree of lireBible()) {
      expect(entree.source, `${entree.id} sans source`).toBeTruthy();
    }
  });

  /**
   * Le lecteur ne voit que ce qui est dans un bloc `yaml`. Une clôture de bloc en trop
   * inverse ouvertures et fermetures pour tout le reste du fichier, et des entrées
   * disparaissent en silence — c'est arrivé le 6 octobre : trente-trois sur quarante-deux,
   * sans qu'aucun test bronche, « au moins une entrée » se contentant des neuf restantes.
   * Compter les « - id: » du fichier brut est le seul contrôle qui voit la fiche telle que
   * son auteur l'a écrite, et non telle que le lecteur veut bien la lire.
   */
  it('le lecteur trouve autant d entrées que la fiche en déclare', () => {
    for (const nom of fichesDeBible()) {
      const brut = readFileSync(`${RACINE}bible/${nom}`, 'utf8');
      const declarees = brut.split('\n').filter((ligne) => ligne.startsWith('- id:')).length;
      expect(lireFiche(brut, nom).length, `${nom} : entrées perdues en chemin`).toBe(declarees);
    }
  });
});

describe('les cartes', () => {
  const bible = statutsDeBible(lireBible());

  for (const regne of TOUS_LES_REGNES) {
    for (const langue of LANGUES) {
      const chemin = cheminDesCartes(langue, regne.id);
      const titre = `${regne.id} en ${langue}`;

      it.skipIf(!existsSync(chemin))(`${titre} : chaque carte passe la validation`, () => {
        const brutes: unknown = JSON.parse(readFileSync(chemin, 'utf8'));
        const problemes = validerCartes(brutes, {
          fichier: `content/${langue}/${regne.id}.json`,
          regne: regne.id,
          saisons: regne.saisons,
          bible,
        });
        expect(problemes).toEqual([]);
      });
    }

    const deuxLangues = LANGUES.every((langue) => existsSync(cheminDesCartes(langue, regne.id)));
    it.skipIf(!deuxLangues)(`${regne.id} : les deux langues portent les mêmes cartes`, () => {
      const [fr, en] = LANGUES.map((langue) => {
        const brutes: unknown = JSON.parse(readFileSync(cheminDesCartes(langue, regne.id), 'utf8'));
        return Array.isArray(brutes)
          ? brutes.map((carte) => (typeof carte?.id === 'string' ? carte.id : '')).filter(Boolean)
          : [];
      });
      expect(validerTraductions(fr ?? [], en ?? [], regne.id)).toEqual([]);
    });
  }
});

describe('les lieux', () => {
  it('forment une liste', () => {
    const brutes: unknown = JSON.parse(readFileSync(`${RACINE}content/lieux.json`, 'utf8'));
    expect(Array.isArray(brutes)).toBe(true);
  });
});
