import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'incendie du palais : ce qu'on détruit pour que l'ennemi ne le prenne pas. */
export function Feu({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 4c18 26 6 36 16 48 8-6 8-16 8-16 14 20 14 40 4 54-10 14-34 18-50 8S14 66 28 46c0 0 4 12 14 12-6-20 6-38 18-54Z" fill="var(--rouge)" />
      <path d="M60 50c10 14 4 20 10 26 4-4 4-8 4-8 6 12 4 24-2 32s-18 8-26 2 0-26 8-34c0 0 2 6 8 6-4-10 2-20-2-24Z" fill="var(--jaune)" />
    </svg>
  );
}
