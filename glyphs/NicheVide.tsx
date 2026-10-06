import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'effacement : la niche que Hangbè laisse vide sur le mur du palais. */
export function NicheVide({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="16" y="14" width="88" height="92" rx="8" fill="var(--encre)" />
      <rect x="28" y="26" width="64" height="68" rx="5" fill="var(--puits)" />
    </svg>
  );
}
