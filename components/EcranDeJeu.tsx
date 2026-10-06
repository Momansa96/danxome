'use client';

import { useEffect, useState } from 'react';
import { finDeRegne, type FinDeRegne } from '@/engine/fins';
import { type Depart, jouer, etatInitial } from '@/engine/jouer';
import { tirerCarte, type Regne } from '@/engine/paquet';
import type { Cote, EtatRegne, Niveau } from '@/engine/types';
import { dictionnaire, remplir } from '@/i18n';
import type { Langue } from '@/i18n/config';
import { ecrire, lire, magasinDuNavigateur } from '@/storage/partie';
import { Carte } from './Carte';
import { Jarre } from './Jarre';

interface Proprietes {
  regne: Regne;
  /** Nom propre du règne, tel que bible/_conventions.md l'écrit. Non traduit. */
  nom: string;
  langue: Langue;
  graine?: number;
  depart?: Depart;
  /** Magasin de sauvegarde. Absent, c'est celui du navigateur ; null, aucune sauvegarde. */
  magasin?: Storage | null;
}

/**
 * L'écran de jeu, E-03 du cahier des charges.
 *
 * Il ne décide rien : le moteur tranche, l'écran montre. Tout ce qui est ici est de
 * l'affichage et de la saisie — c'est ce qui permet de tester les règles sans interface
 * et l'interface sans règles.
 */
export function EcranDeJeu({ regne, nom, langue, graine, depart, magasin }: Proprietes) {
  const t = dictionnaire(langue).jeu;
  const [etat, setEtat] = useState<EtatRegne>(() =>
    etatInitial(regne, { ...depart, ...(graine === undefined ? {} : { graine }) }),
  );
  const [fin, setFin] = useState<FinDeRegne | null>(null);
  const [apercu, setApercu] = useState<Cote | null>(null);

  const ou = (): Storage | null =>
    magasin === undefined ? magasinDuNavigateur() : magasin;

  // La reprise se fait après le montage, jamais au premier rendu : l'export statique
  // produit un HTML sans stockage, et le lire avant l'hydratation donnerait deux rendus
  // différents pour la même page.
  //
  // set-state-in-effect est désactivée ici en connaissance de cause. La règle vise les
  // rendus en cascade ; celui-ci a lieu une fois, au montage, et il est le prix à payer
  // pour afficher la première carte dans le HTML statique. L'alternative — n'afficher le
  // jeu qu'une fois monté — remplacerait la carte par un écran d'attente à chaque
  // ouverture, ce qui coûte plus cher au joueur que ce rendu supplémentaire.
  //
  useEffect(() => {
    const rangee = lire(ou());
    // Une partie d'un autre règne n'est pas celle-ci : la reprendre mélangerait les deux.
    if (rangee === null || rangee.regne !== regne.id) return;
    /* eslint-disable react-hooks/set-state-in-effect -- voir le commentaire ci-dessus */
    setEtat(rangee);
    setFin(finDeRegne(rangee.niveaux, rangee.saison, regne.saisons));
    /* eslint-enable react-hooks/set-state-in-effect */
    // Tableau vide volontaire : la reprise est un évènement unique, au montage. Relire le
    // magasin parce que le règne a changé écraserait la partie en cours par celle qui
    // était rangée — exactement ce que la reprise doit éviter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const carte = fin === null ? tirerCarte(regne, etat).carte : null;

  const choisir = (cote: Cote) => {
    const tour = jouer(regne, etat, cote);
    setApercu(null);
    setEtat(tour.etat);
    setFin(tour.fin);
    ecrire(ou(), tour.etat);
  };

  /** Les trois premières saisons portent un indice, puis le jeu se tait (section 6). */
  const indice = fin === null ? t.tutoriel[etat.saison] : undefined;

  /**
   * Règle 6 de la section 4 : une carte inventée n'a pas de source, et le verso le dit au
   * joueur. Le verso n'existe pas encore et le jeu est pourtant en ligne : tant qu'aucune
   * carte du paquet n'affirme quoi que ce soit d'historique, l'écran le dit lui-même.
   *
   * Déduit du contenu, jamais d'un drapeau : l'avertissement s'effacera de lui-même le
   * jour où une carte attestée entrera dans le paquet. Un drapeau, on l'oublierait.
   */
  const toutInvente =
    fin === null && regne.cartes.every((carte) => carte.verso.statut === 'invente');

  const bougeront: Niveau[] =
    carte === null || apercu === null
      ? []
      : (Object.keys(carte[apercu === 'g' ? 'gauche' : 'droite'].effets) as Niveau[]);

  return (
    <main className="mur page jeu">
      <header className="jeu-entete">
        <p className="jeu-regne">
          <strong>{nom}</strong>{' '}
          {/* Le règne fini, il n'y a plus de saison en cours : afficher « saison 7 sur 6 »
              serait faux, et un règne brisé n'est pas arrivé au bout de son compte. */}
          {fin === null ? (
            <span>{remplir(t.saison, { saison: etat.saison + 1, saisons: regne.saisons })}</span>
          ) : null}
        </p>
      </header>

      <Jarre niveaux={etat.niveaux} bougeront={bougeront} langue={langue} />

      {carte === null || fin !== null ? (
        <p className="jeu-fin" role="status">
          {t.fins[fin?.fin ?? 'accompli']}
        </p>
      ) : (
        <Carte carte={carte} langue={langue} onChoix={choisir} onApercu={setApercu} />
      )}

      {indice === undefined ? null : (
        <p className="jeu-tutoriel" data-testid="tutoriel">
          {indice}
        </p>
      )}

      {toutInvente ? (
        <p className="jeu-avertissement" data-testid="tout-invente">
          {t.toutInvente}
        </p>
      ) : null}
    </main>
  );
}
