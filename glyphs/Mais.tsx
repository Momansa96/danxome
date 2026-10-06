import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le maïs, sur quoi portait d'abord la redevance kouzou. */
export function Mais({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <ellipse cx="60" cy="56" rx="24" ry="44" fill="var(--jaune)" />
      <path d="M36 70C18 70 8 56 8 36c20 0 32 12 34 32Z" fill="var(--argile)" />
      <path d="M84 70c18 0 28-14 28-34-20 0-32 12-34 32Z" fill="var(--argile)" />
      <rect x="55" y="96" width="10" height="20" rx="4" fill="var(--encre)" />
    </svg>
  );
}
