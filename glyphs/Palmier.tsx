import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le palmier, la richesse du pays. */
export function Palmier({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="54" y="52" width="12" height="56" rx="5" fill="var(--encre)" />
      <path d="M60 50C40 50 20 40 14 26c22-4 38 6 46 20Z" fill="var(--jaune)" />
      <path d="M60 50c20 0 40-10 46-24-22-4-38 6-46 20Z" fill="var(--jaune)" />
      <path d="M60 50C54 30 56 14 60 6c6 10 8 26 2 44Z" fill="var(--jaune)" />
    </svg>
  );
}
