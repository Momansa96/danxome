import { CADRE, type ProprietesDeGlyphe } from './types';

/** La rivière : l'Ouémè, le Koufo, le Zou, qui bornaient le royaume. */
export function Riviere({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M18 6c28 24-20 42 8 64s-16 32 6 44h26c-24-14-4-26-28-46s24-36-4-62Z" fill="var(--indigo)" />
      <path d="M72 6c28 24-20 42 8 64s-16 32 6 44h26c-24-14-4-26-28-46s24-36-4-62Z" fill="var(--indigo)" />
    </svg>
  );
}
