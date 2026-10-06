import type { ComponentType } from 'react';
import { Ancetres } from './Ancetres';
import { Armee } from './Armee';
import { Buffle } from './Buffle';
import { Calebasse } from './Calebasse';
import { Caravelle } from './Caravelle';
import { Cour } from './Cour';
import { Fusil } from './Fusil';
import { Greniers } from './Greniers';
import { HoueDeGuerre } from './HoueDeGuerre';
import { Jarre } from './Jarre';
import { Jumeaux } from './Jumeaux';
import { Nasse } from './Nasse';
import { Palais } from './Palais';
import { Palmier } from './Palmier';
import { Poisson } from './Poisson';
import { Requin } from './Requin';
import { Sabre } from './Sabre';
import { Source } from './Source';
import { Tambour } from './Tambour';
import { Tombe } from './Tombe';
import { Tresor } from './Tresor';
import type { ProprietesDeGlyphe } from './types';

/**
 * Le registre des glyphes, par lequel une carte désigne le sien.
 *
 * Une carte ne cite pas un composant mais un nom, parce qu'elle vient d'un fichier JSON
 * écrit à la main. Le validateur refuse un nom absent de ce registre : sans quoi une carte
 * citerait un dessin qui n'existe pas, et l'écran afficherait un trou là où le glyphe
 * devait être.
 */
export const GLYPHES: Record<string, ComponentType<ProprietesDeGlyphe>> = {
  Ancetres,
  Armee,
  Buffle,
  Calebasse,
  Caravelle,
  Cour,
  Fusil,
  Greniers,
  HoueDeGuerre,
  Jarre,
  Jumeaux,
  Nasse,
  Palais,
  Palmier,
  Poisson,
  Requin,
  Sabre,
  Source,
  Tambour,
  Tombe,
  Tresor,
};

export const NOMS_DE_GLYPHES = Object.keys(GLYPHES);

export type { ProprietesDeGlyphe } from './types';
