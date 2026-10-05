'use client';

import { useRef, useState } from 'react';
import type { Carte as CarteDeJeu, Cote } from '@/engine/types';
import { dictionnaire } from '@/i18n';
import type { Langue } from '@/i18n/config';

/** Au-delà de ce déplacement, le choix est joué au relâchement. */
export const SEUIL_CHOIX = 60;
/** En deçà, on considère que le doigt n'a pas encore choisi de côté. */
const SEUIL_APERCU = 12;

interface Proprietes {
  carte: CarteDeJeu;
  langue: Langue;
  onChoix: (cote: Cote) => void;
  /** Côté vers lequel le doigt va, ou null au repos. Sert à montrer les niveaux touchés. */
  onApercu?: (cote: Cote | null) => void;
}

function coteDu(ecart: number, seuil: number): Cote | null {
  if (ecart >= seuil) return 'd';
  if (ecart <= -seuil) return 'g';
  return null;
}

export function Carte({ carte, langue, onChoix, onApercu }: Proprietes) {
  const t = dictionnaire(langue).jeu;
  const depart = useRef<number | null>(null);
  const [ecart, setEcart] = useState(0);

  const relacher = () => {
    depart.current = null;
    setEcart(0);
    onApercu?.(null);
  };

  return (
    <article
      className="carte"
      data-testid="carte"
      style={ecart === 0 ? undefined : { transform: `translateX(${ecart}px)` }}
      onPointerDown={(evenement) => {
        depart.current = evenement.clientX;
        setEcart(0);
      }}
      onPointerMove={(evenement) => {
        if (depart.current === null) return;
        const suivant = evenement.clientX - depart.current;
        setEcart(suivant);
        onApercu?.(coteDu(suivant, SEUIL_APERCU));
      }}
      onPointerUp={(evenement) => {
        if (depart.current === null) return;
        const cote = coteDu(evenement.clientX - depart.current, SEUIL_CHOIX);
        relacher();
        if (cote !== null) onChoix(cote);
      }}
      onPointerCancel={relacher}
      onPointerLeave={() => {
        if (depart.current !== null) relacher();
      }}
    >
      <div className="carte-parole">
        <p className="carte-conseiller">{carte.conseiller}</p>
        <p className="recit carte-texte">{carte.texte}</p>
      </div>

      <div className="carte-choix">
        {(['gauche', 'droite'] as const).map((cote) => (
          <button
            key={cote}
            type="button"
            data-testid="choix"
            className="bouton bouton--contour"
            onClick={() => onChoix(cote === 'gauche' ? 'g' : 'd')}
          >
            {carte[cote].libelle}
          </button>
        ))}
      </div>
      <p className="carte-consigne">{t.consigneGlissement}</p>
    </article>
  );
}
