import { CADRE, type ProprietesDeGlyphe } from './types';

/** La caravelle européenne, emblème d'Agadja (bible : agadja/embleme). */
export function Caravelle({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M12 70H108L92 94H28Z" fill="var(--encre)" />
      <path d="M55 14V66H24Z" fill="var(--kaolin)" />
      <path d="M65 26V66H98Z" fill="var(--kaolin)" />
      <rect x="8" y="100" width="104" height="9" rx="4" fill="var(--indigo)" />
    </svg>
  );
}
