import { CADRE, type ProprietesDeGlyphe } from './types';

/** La fronde, avec laquelle on lançait des résidus de minerai ferrugineux. */
export function Fronde({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M42 50h36l-8 26H50Z" fill="var(--argile)" />
      <path d="M42 50 18 12h8l24 38Z" fill="var(--kaolin)" />
      <path d="M78 50 102 12h-8L70 50Z" fill="var(--kaolin)" />
      <circle cx="60" cy="96" r="14" fill="var(--encre)" />
    </svg>
  );
}
