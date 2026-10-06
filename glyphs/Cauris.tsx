import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le cauri, monnaie du royaume : l'impôt, les dots et les offrandes s'y comptent. */
export function Cauris({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <ellipse cx="60" cy="60" rx="34" ry="46" fill="var(--kaolin)" />
      <rect x="52" y="30" width="16" height="60" rx="8" fill="var(--encre)" />
    </svg>
  );
}
