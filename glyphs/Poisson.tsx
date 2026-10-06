import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le poisson des emblèmes de Houégbadja (bible : houegbadja/emblemes). */
export function Poisson({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M16 60C34 34 74 30 94 60 74 90 34 86 16 60Z" fill="var(--indigo)" />
      <path d="M94 60 116 42 110 60 116 78Z" fill="var(--jaune)" />
      <circle cx="38" cy="53" r="6" fill="var(--kaolin)" />
    </svg>
  );
}
