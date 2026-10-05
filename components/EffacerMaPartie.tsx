'use client';

import { useState } from 'react';
import { dictionnaire } from '@/i18n';
import type { Langue } from '@/i18n/config';
import { effacer, magasinDuNavigateur } from '@/storage/partie';

interface Proprietes {
  langue: Langue;
  /** Magasin de sauvegarde. Absent, c'est celui du navigateur ; null, aucune sauvegarde. */
  magasin?: Storage | null;
}

/**
 * Le bouton « Effacer ma partie » des réglages (cahier des charges, section 5).
 *
 * L'avertissement est montré avant, pas après : la partie effacée ne se récupère pas.
 * Le message de succès n'apparaît qu'une fois l'effacement fait — ne jamais confirmer au
 * joueur ce qui n'a pas eu lieu.
 */
export function EffacerMaPartie({ langue, magasin }: Proprietes) {
  const t = dictionnaire(langue).reglages;
  const [efface, setEfface] = useState(false);

  return (
    <div className="reglages-effacer">
      <p className="reglages-avertissement">{t.avertissement}</p>
      <button
        type="button"
        className="bouton bouton--contour"
        onClick={() => {
          effacer(magasin === undefined ? magasinDuNavigateur() : magasin);
          setEfface(true);
        }}
      >
        {t.effacer}
      </button>
      {efface ? (
        <p className="reglages-fait" role="status">
          {t.efface}
        </p>
      ) : null}
    </div>
  );
}
