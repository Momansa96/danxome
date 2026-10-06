import { CADRE, type ProprietesDeGlyphe } from './types';

/** La justice du roi : Houégbadja interdit toute autre justice que la sienne. */
export function Sabre({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M26 96 86 20l14 10-54 78Z" fill="var(--kaolin)" />
      <rect x="14" y="92" width="30" height="12" rx="5" fill="var(--encre)" />
    </svg>
  );
}
