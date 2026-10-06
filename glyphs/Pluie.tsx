import { CADRE, type ProprietesDeGlyphe } from './types';

/** La pluie, qu'un chef vendit à Houégbadja avec son culte. */
export function Pluie({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M26 56a24 24 0 0 1 10-44 28 28 0 0 1 52 8 20 20 0 0 1-4 36Z" fill="var(--kaolin)" />
      <path d="M34 70 26 94a9 9 0 0 0 16 0Z" fill="var(--indigo)" />
      <path d="M60 76 52 100a9 9 0 0 0 16 0Z" fill="var(--indigo)" />
      <path d="M86 70 78 94a9 9 0 0 0 16 0Z" fill="var(--indigo)" />
    </svg>
  );
}
