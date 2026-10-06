import type { Statut as StatutHistorique } from '@/engine/types';
import { dictionnaire } from '@/i18n';
import type { Langue } from '@/i18n/config';

/**
 * Le statut historique d'une carte, montré au joueur (cahier des charges, section 8).
 *
 * **Un carré de couleur et toujours le mot.** La couleur seule ne porte jamais
 * l'information : un joueur qui ne distingue pas l'indigo du rouge doit lire la même chose
 * qu'un autre. C'est aussi ce qui permet de citer un statut à voix haute.
 *
 * Le carré est décoratif et masqué au lecteur d'écran — sans quoi il annoncerait deux fois
 * la même chose.
 */
export function Statut({ statut, langue }: { statut: StatutHistorique; langue: Langue }) {
  const mot = dictionnaire(langue).jeu.statuts[statut];
  return (
    <span className={`statut statut--${statut}`} data-testid="statut">
      <span className="statut-carre" aria-hidden="true" />
      {mot}
    </span>
  );
}
