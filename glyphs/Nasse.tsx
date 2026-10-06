import { CADRE, type ProprietesDeGlyphe } from './types';

/** La nasse des emblèmes de Houégbadja : ce qui laisse entrer et ne laisse pas sortir. */
export function Nasse({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M34 26 100 48V72L34 94Z" fill="var(--argile)" />
      <ellipse cx="34" cy="60" rx="12" ry="34" fill="var(--kaolin)" />
      <ellipse cx="34" cy="60" rx="5" ry="18" fill="var(--encre)" />
    </svg>
  );
}
