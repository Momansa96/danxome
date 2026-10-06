import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le cabri, offert aux ancêtres et aux fétiches. */
export function Betail({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <ellipse cx="62" cy="64" rx="34" ry="22" fill="var(--kaolin)" />
      <circle cx="26" cy="48" r="16" fill="var(--kaolin)" />
      <path d="M18 34C8 24 12 12 22 16c8 4 6 14 2 20Z" fill="var(--argile)" />
      <rect x="40" y="84" width="10" height="28" fill="var(--encre)" />
      <rect x="78" y="84" width="10" height="28" fill="var(--encre)" />
    </svg>
  );
}
