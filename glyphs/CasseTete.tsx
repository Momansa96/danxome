import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le casse-tête de bois, arme des premiers guerriers. */
export function CasseTete({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="51" y="46" width="18" height="68" rx="8" fill="var(--argile)" />
      <ellipse cx="60" cy="32" rx="30" ry="26" fill="var(--kaolin)" />
    </svg>
  );
}
