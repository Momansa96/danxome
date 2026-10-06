import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le niveau Ancêtres de la jarre : l'objet de fer planté devant les tombeaux. */
export function Ancetres({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M14 50C14 30 34 16 60 16S106 30 106 50Z" fill="var(--argile)" />
      <rect x="55" y="50" width="10" height="56" fill="var(--encre)" />
      <circle cx="60" cy="50" r="10" fill="var(--jaune)" />
    </svg>
  );
}
