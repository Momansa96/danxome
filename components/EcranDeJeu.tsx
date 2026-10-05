'use client';

import { useState } from 'react';
import type { FinDeRegne } from '@/engine/fins';
import { type Depart, jouer, etatInitial } from '@/engine/jouer';
import { tirerCarte, type Regne } from '@/engine/paquet';
import type { Cote, EtatRegne, Niveau } from '@/engine/types';
import { dictionnaire, remplir } from '@/i18n';
import type { Langue } from '@/i18n/config';
import { Carte } from './Carte';
import { Jarre } from './Jarre';

interface Proprietes {
  regne: Regne;
  /** Nom propre du règne, tel que bible/_conventions.md l'écrit. Non traduit. */
  nom: string;
  langue: Langue;
  graine?: number;
  depart?: Depart;
}

/**
 * L'écran de jeu, E-03 du cahier des charges.
 *
 * Il ne décide rien : le moteur tranche, l'écran montre. Tout ce qui est ici est de
 * l'affichage et de la saisie — c'est ce qui permet de tester les règles sans interface
 * et l'interface sans règles.
 */
export function EcranDeJeu({ regne, nom, langue, graine, depart }: Proprietes) {
  const t = dictionnaire(langue).jeu;
  const [etat, setEtat] = useState<EtatRegne>(() =>
    etatInitial(regne, { ...depart, ...(graine === undefined ? {} : { graine }) }),
  );
  const [fin, setFin] = useState<FinDeRegne | null>(null);
  const [apercu, setApercu] = useState<Cote | null>(null);

  const carte = fin === null ? tirerCarte(regne, etat).carte : null;

  const choisir = (cote: Cote) => {
    const tour = jouer(regne, etat, cote);
    setApercu(null);
    setEtat(tour.etat);
    setFin(tour.fin);
  };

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
    </main>
  );
}
