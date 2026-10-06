import { CADRE, type ProprietesDeGlyphe } from './types';

/** Une saison : une carte, un tour de la roue des travaux. */
export function Saison({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 8a52 52 0 0 1 0 104Z" fill="var(--indigo)" />
      <path d="M60 8a52 52 0 0 0 0 104Z" fill="var(--jaune)" />
      <circle cx="60" cy="60" r="14" fill="var(--kaolin)" />
    </svg>
  );
}
