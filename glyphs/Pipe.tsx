import { CADRE, type ProprietesDeGlyphe } from './types';

/** La pipe de cuivre ou d'argent des Dahoméens aisés. */
export function Pipe({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M64 64h42a10 10 0 0 1 0 20H64Z" fill="var(--argile)" />
      <path d="M30 34h34v50H30a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6Z" fill="var(--jaune)" />
      <ellipse cx="47" cy="34" rx="17" ry="8" fill="var(--encre)" />
    </svg>
  );
}
