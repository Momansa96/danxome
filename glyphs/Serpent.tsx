import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le bon serpent Dangbè, acheté par Agadja après la conquête de Savi. */
export function Serpent({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M16 96c0-26 26-26 26-44S20 24 20 12h16c0 8 22 14 22 40s-26 24-26 44Z" fill="var(--jaune)" />
      <path d="M58 96c0-26 26-26 26-44S62 24 62 12h16c0 8 22 14 22 40s-26 24-26 44Z" fill="var(--jaune)" />
      <rect x="16" y="96" width="88" height="14" rx="7" fill="var(--argile)" />
    </svg>
  );
}
