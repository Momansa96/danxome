import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le masque des cérémonies : ce qui se montre et ce qui reste caché. */
export function Masque({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 8c28 0 40 20 40 44s-16 60-40 60-40-36-40-60S32 8 60 8Z" fill="var(--kaolin)" />
      <path d="M34 48h22l-6 14H40Z" fill="var(--encre)" />
      <path d="M86 48H64l6 14h10Z" fill="var(--encre)" />
      <rect x="48" y="84" width="24" height="8" rx="4" fill="var(--encre)" />
    </svg>
  );
}
