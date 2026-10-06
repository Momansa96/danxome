import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'étoffe échangée aux comptoirs, et dont se font les appliqués. */
export function Etoffe({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M10 26h100v22c-18 10-36-10-54 0s-28 12-46 2Z" fill="var(--rouge)" />
      <path d="M10 50c18 10 28 8 46-2s36 10 54 0v22c-18 10-36-10-54 0s-28 12-46 2Z" fill="var(--jaune)" />
      <path d="M10 74c18 10 28 8 46-2s36 10 54 0v22H10Z" fill="var(--indigo)" />
    </svg>
  );
}
