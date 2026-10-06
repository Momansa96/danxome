import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le sentier : l'itinéraire du joueur vers les lieux réels. */
export function Chemin({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M34 112c0-26 52-26 52-52S34 34 34 8h22c0 18 52 20 52 52s-52 32-52 52Z" fill="var(--argile)" />
      <circle cx="90" cy="26" r="11" fill="var(--kaolin)" />
      <circle cx="44" cy="92" r="11" fill="var(--kaolin)" />
    </svg>
  );
}
