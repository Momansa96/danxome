import { CADRE, type ProprietesDeGlyphe } from './types';

/** La lune : les mois du royaume se comptent en lunes. */
export function Lune({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M78 8a56 56 0 1 0 0 104A44 44 0 0 1 78 8Z" fill="var(--kaolin)" />
      <circle cx="96" cy="26" r="7" fill="var(--jaune)" />
    </svg>
  );
}
