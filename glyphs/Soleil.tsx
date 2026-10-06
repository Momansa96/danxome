import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le soleil, qui marque les heures du jour dans le découpage dahoméen. */
export function Soleil({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <circle cx="60" cy="60" r="28" fill="var(--jaune)" />
      <path d="M60 2 68 24H52Z" fill="var(--jaune)" />
      <path d="M60 118 52 96h16Z" fill="var(--jaune)" />
      <path d="M2 60 24 52v16Z" fill="var(--jaune)" />
      <path d="M118 60 96 68V52Z" fill="var(--jaune)" />
    </svg>
  );
}
