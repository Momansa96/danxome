import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le hamac, prérogative royale : seul le roi pouvait s'y faire porter. */
export function Hamac({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M14 34c22 54 70 54 92 0v14c-22 54-70 54-92 0Z" fill="var(--kaolin)" />
      <rect x="10" y="20" width="10" height="92" rx="4" fill="var(--encre)" />
      <rect x="100" y="20" width="10" height="92" rx="4" fill="var(--encre)" />
    </svg>
  );
}
