import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le plateau d'Abomey et les monts des Mahis. */
export function Colline({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M4 102 42 44l26 36 18-24 30 46Z" fill="var(--argile)" />
      <path d="M30 68 42 44l14 20Z" fill="var(--kaolin)" />
      <rect x="4" y="100" width="112" height="12" rx="5" fill="var(--encre)" />
    </svg>
  );
}
