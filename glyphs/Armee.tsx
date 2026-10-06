import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le niveau Armée de la jarre. */
export function Armee({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 10 102 26V62C102 88 84 104 60 112 36 104 18 88 18 62V26Z" fill="var(--kaolin)" />
      <path d="M60 28 86 38V62C86 78 75 88 60 94 45 88 34 78 34 62V38Z" fill="var(--rouge)" />
    </svg>
  );
}
