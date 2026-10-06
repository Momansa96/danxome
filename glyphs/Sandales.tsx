import { CADRE, type ProprietesDeGlyphe } from './types';

/** Les sandales, autre prérogative que le roi se réservait. */
export function Sandales({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M20 24c16 0 22 10 22 30s-6 42-22 42S4 80 4 54s0-30 16-30Z" fill="var(--argile)" />
      <path d="M100 24c16 0 16 4 16 30s-6 42-22 42-20-22-20-42 10-30 26-30Z" fill="var(--argile)" />
      <rect x="12" y="40" width="20" height="7" rx="3" fill="var(--kaolin)" />
      <rect x="86" y="40" width="20" height="7" rx="3" fill="var(--kaolin)" />
    </svg>
  );
}
