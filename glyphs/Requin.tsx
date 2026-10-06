import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le requin, emblème attribué à Béhanzin. À confirmer quand sa fiche de bible sera écrite. */
export function Requin({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M10 64C32 42 78 40 98 60L114 50 108 64 114 80 98 70C78 88 32 86 10 64Z" fill="var(--indigo)" />
      <path d="M52 42 60 14 70 44Z" fill="var(--indigo)" />
      <circle cx="30" cy="58" r="5" fill="var(--kaolin)" />
      <path d="M18 70 38 74 34 80Z" fill="var(--kaolin)" />
    </svg>
  );
}
