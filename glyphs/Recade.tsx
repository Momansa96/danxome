import { CADRE, type ProprietesDeGlyphe } from './types';

/** La récade, bâton de commandement : elle atteste que le messager parle au nom du roi. */
export function Recade({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M20 102 80 30l14 12-60 72Z" fill="var(--argile)" />
      <circle cx="90" cy="28" r="18" fill="var(--jaune)" />
      <circle cx="90" cy="28" r="7" fill="var(--encre)" />
    </svg>
  );
}
