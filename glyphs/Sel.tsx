import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le sel, que les marchands échangeaient contre un droit de passage. */
export function Sel({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 10 94 70H26Z" fill="var(--kaolin)" />
      <path d="M20 112 40 74h40l20 38Z" fill="var(--kaolin)" />
      <path d="M60 10 76 38H44Z" fill="var(--argile)" />
    </svg>
  );
}
