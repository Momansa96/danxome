import { CADRE, type ProprietesDeGlyphe } from './types';

/** Les festins de Houégbadja, par quoi il s'attache les chefs voisins. */
export function Calebasse({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <circle cx="60" cy="74" r="34" fill="var(--jaune)" />
      <path d="M26 74h68a34 34 0 0 0-68 0Z" fill="var(--kaolin)" />
      <rect x="52" y="12" width="16" height="22" rx="7" fill="var(--encre)" />
    </svg>
  );
}
