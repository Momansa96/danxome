/**
 * Les cibles d'équilibre de la section 5, tenues par la CI.
 *
 * Un rapport d'équilibre qu'on lit une fois et qu'on oublie ne protège de rien : une
 * carte retouchée trois semaines plus tard peut faire sortir un règne de ses cibles sans
 * que personne ne relance la simulation. Le contrôle vit donc ici, et tombe tout seul.
 *
 * L'échantillon est réduit par rapport aux dix mille parties du cahier : il suffit à voir
 * un déséquilibre franc sans allonger chaque commit. La passe complète reste à lancer
 * avant un gel de contenu.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Regne } from '../engine/paquet';
import { TOUS_LES_REGNES } from '../engine/regnes';
import type { Carte } from '../engine/types';
import { ecartsAuxCibles, simulerTousLesProfils } from '../scripts/simuler';

const RACINE = fileURLToPath(new URL('..', import.meta.url));

/** Assez pour voir un déséquilibre franc, assez peu pour tenir dans chaque commit. */
const PARTIES = 500;

describe("l'équilibre des règnes", () => {
  for (const dynastie of TOUS_LES_REGNES) {
    const chemin = `${RACINE}content/fr/${dynastie.id}.json`;

    it.skipIf(!existsSync(chemin))(`${dynastie.id} tient ses cibles`, () => {
      const cartes = JSON.parse(readFileSync(chemin, 'utf8')) as Carte[];
      const regne: Regne = { id: dynastie.id, saisons: dynastie.saisons, cartes };
      expect(ecartsAuxCibles(simulerTousLesProfils(regne, PARTIES))).toEqual([]);
    });
  }
});
