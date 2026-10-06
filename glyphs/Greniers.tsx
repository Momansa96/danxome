import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le niveau Greniers de la jarre. */
export function Greniers({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 12 108 48H12Z" fill="var(--argile)" />
      <rect x="24" y="48" width="72" height="60" rx="6" fill="var(--jaune)" />
      <rect x="50" y="76" width="20" height="32" fill="var(--encre)" />
    </svg>
  );
}
