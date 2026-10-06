import { CADRE, type ProprietesDeGlyphe } from './types';

/** La houe de guerre des emblèmes de Houégbadja. */
export function HoueDeGuerre({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="10" y="55" width="72" height="11" rx="5" fill="var(--argile)" />
      <path d="M78 32 112 48V74L78 90Z" fill="var(--kaolin)" />
    </svg>
  );
}
