import { CADRE, type ProprietesDeGlyphe } from './types';

/** Fa, le Destin, consulté avant toute décision importante. */
export function Fa({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="10" y="40" width="100" height="56" rx="12" fill="var(--argile)" />
      <circle cx="34" cy="62" r="8" fill="var(--encre)" />
      <circle cx="60" cy="62" r="8" fill="var(--encre)" />
      <circle cx="86" cy="62" r="8" fill="var(--encre)" />
      <rect x="26" y="80" width="68" height="8" rx="4" fill="var(--kaolin)" />
    </svg>
  );
}
