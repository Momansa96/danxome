import type { ComponentType } from 'react';
import { Ancetres } from './Ancetres';
import { Arc } from './Arc';
import { Armee } from './Armee';
import { Autel } from './Autel';
import { Baril } from './Baril';
import { Betail } from './Betail';
import { Buffle } from './Buffle';
import { Calebasse } from './Calebasse';
import { Canon } from './Canon';
import { Caravelle } from './Caravelle';
import { CasseTete } from './CasseTete';
import { Cauris } from './Cauris';
import { Chaine } from './Chaine';
import { Chemin } from './Chemin';
import { Colline } from './Colline';
import { Cour } from './Cour';
import { Drapeau } from './Drapeau';
import { Embuscade } from './Embuscade';
import { Etoffe } from './Etoffe';
import { Fa } from './Fa';
import { Feu } from './Feu';
import { Foret } from './Foret';
import { Fort } from './Fort';
import { Fronde } from './Fronde';
import { Fusil } from './Fusil';
import { Greniers } from './Greniers';
import { Hamac } from './Hamac';
import { HoueDeGuerre } from './HoueDeGuerre';
import { HuileDePalme } from './HuileDePalme';
import { Igname } from './Igname';
import { Jarre } from './Jarre';
import { Jumeaux } from './Jumeaux';
import { Lance } from './Lance';
import { Libation } from './Libation';
import { Lune } from './Lune';
import { Mais } from './Mais';
import { Masque } from './Masque';
import { Nasse } from './Nasse';
import { NicheVide } from './NicheVide';
import { Palais } from './Palais';
import { Palmier } from './Palmier';
import { Parasol } from './Parasol';
import { Perles } from './Perles';
import { Pipe } from './Pipe';
import { Pluie } from './Pluie';
import { Poisson } from './Poisson';
import { Recade } from './Recade';
import { Requin } from './Requin';
import { Riviere } from './Riviere';
import { Sabre } from './Sabre';
import { Saison } from './Saison';
import { Sandales } from './Sandales';
import { Sel } from './Sel';
import { Serpent } from './Serpent';
import { Soleil } from './Soleil';
import { Source } from './Source';
import { Tambour } from './Tambour';
import { Temple } from './Temple';
import { Tombe } from './Tombe';
import { Tresor } from './Tresor';
import { Vague } from './Vague';
import type { ProprietesDeGlyphe } from './types';

/**
 * Le registre des glyphes, par lequel une carte désigne le sien.
 *
 * Une carte ne cite pas un composant mais un nom, parce qu'elle vient d'un fichier JSON
 * écrit à la main. Le validateur refuse un nom absent de ce registre : sans quoi une carte
 * citerait un dessin qui n'existe pas, et l'écran afficherait un trou là où le glyphe
 * devait être.
 *
 * Les imports sont statiques et nommés un par un, pour que l'export statique n'embarque
 * que les glyphes réellement cités. La contrepartie est une liste tenue à la main, donc un
 * piège : `charte.test.ts` la compare au contenu du dossier et tombe dès qu'elles
 * divergent. Un glyphe oublié ici serait un dessin livré que personne ne peut afficher.
 */
export const GLYPHES: Record<string, ComponentType<ProprietesDeGlyphe>> = {
  Ancetres,
  Arc,
  Armee,
  Autel,
  Baril,
  Betail,
  Buffle,
  Calebasse,
  Canon,
  Caravelle,
  CasseTete,
  Cauris,
  Chaine,
  Chemin,
  Colline,
  Cour,
  Drapeau,
  Embuscade,
  Etoffe,
  Fa,
  Feu,
  Foret,
  Fort,
  Fronde,
  Fusil,
  Greniers,
  Hamac,
  HoueDeGuerre,
  HuileDePalme,
  Igname,
  Jarre,
  Jumeaux,
  Lance,
  Libation,
  Lune,
  Mais,
  Masque,
  Nasse,
  NicheVide,
  Palais,
  Palmier,
  Parasol,
  Perles,
  Pipe,
  Pluie,
  Poisson,
  Recade,
  Requin,
  Riviere,
  Sabre,
  Saison,
  Sandales,
  Sel,
  Serpent,
  Soleil,
  Source,
  Tambour,
  Temple,
  Tombe,
  Tresor,
  Vague,
};

export const NOMS_DE_GLYPHES = Object.keys(GLYPHES);

export type { ProprietesDeGlyphe } from './types';
