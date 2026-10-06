import type { Regne } from '@/engine/paquet';
import { REGNES, REGNE_SECRET } from '@/engine/regnes';
import type { Carte } from '@/engine/types';
import type { Langue } from '@/i18n/config';
import { regneDeDemonstration } from './demonstration';
import houegbadjaFr from './fr/houegbadja.json';

/**
 * Le paquet d'un règne, dans la langue demandée.
 *
 * Les cartes sont importées statiquement : l'export statique n'a pas de serveur pour
 * aller les chercher, et un `import()` dynamique les sortirait du HTML prérendu — la
 * première carte n'apparaîtrait qu'après hydratation.
 *
 * Le fichier JSON n'est pas revalidé ici. `content/contenu.test.ts` le passe au
 * validateur à chaque commit poussé : un contenu figé dans le dépôt se contrôle à la
 * porte, pas à chaque ouverture de page sur le téléphone du joueur.
 */
const PAQUETS: Partial<Record<Langue, Record<string, Carte[]>>> = {
  fr: { houegbadja: houegbadjaFr as Carte[] },
};

export function regneJouable(id: string, langue: Langue): Regne | null {
  const dynastie = [...REGNES, REGNE_SECRET].find((regne) => regne.id === id);
  const cartes = PAQUETS[langue]?.[id];
  if (dynastie === undefined || cartes === undefined) return null;
  return { id: dynastie.id, saisons: dynastie.saisons, cartes };
}

/**
 * Ce que l'écran de jeu doit afficher aujourd'hui pour une langue donnée.
 *
 * Le français a son premier règne écrit ; l'anglais ne l'a pas encore, la traduction
 * étant prévue en semaine 3. Lui servir les cartes françaises serait pire que la
 * démonstration : le joueur anglophone y lirait une langue qu'il n'a pas choisie, et le
 * jeu affirmerait en plus des faits historiques dans un texte que personne n'a relu.
 * La démonstration, elle, annonce au joueur que ses scènes sont inventées.
 */
export function regneDuJour(langue: Langue): { regne: Regne; nom: string } {
  const reel = regneJouable('houegbadja', langue);
  if (reel === null) return { regne: regneDeDemonstration(langue), nom: 'Démonstration' };
  return { regne: reel, nom: 'Houégbadja' };
}
