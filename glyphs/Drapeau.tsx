import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le drapeau planté : ce qui change de main à la fin d'un règne. */
export function Drapeau({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="24" y="8" width="11" height="104" rx="5" fill="var(--encre)" />
      <path d="M35 16h66l-16 22 16 22H35Z" fill="var(--rouge)" />
    </svg>
  );
}
