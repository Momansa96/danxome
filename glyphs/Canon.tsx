import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le canon obtenu des Européens, traîné sur son affût. */
export function Canon({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="14" y="44" width="78" height="18" rx="8" fill="var(--encre)" />
      <path d="M20 62h68l-10 22H30Z" fill="var(--argile)" />
      <circle cx="40" cy="92" r="18" fill="var(--kaolin)" />
      <circle cx="84" cy="92" r="12" fill="var(--kaolin)" />
    </svg>
  );
}
