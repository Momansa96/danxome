import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le niveau Trésor de la jarre : des cauris, la monnaie du royaume. */
export function Tresor({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <ellipse cx="42" cy="44" rx="24" ry="18" fill="var(--kaolin)" />
      <ellipse cx="80" cy="60" rx="24" ry="18" fill="var(--kaolin)" />
      <ellipse cx="50" cy="86" rx="24" ry="18" fill="var(--kaolin)" />
      <rect x="38" y="42" width="8" height="5" rx="2" fill="var(--encre)" />
      <rect x="76" y="58" width="8" height="5" rx="2" fill="var(--encre)" />
      <rect x="46" y="84" width="8" height="5" rx="2" fill="var(--encre)" />
    </svg>
  );
}
