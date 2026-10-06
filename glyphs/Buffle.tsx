import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le buffle, emblème attribué à Ghézo. À confirmer quand sa fiche de bible sera écrite. */
export function Buffle({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <ellipse cx="60" cy="76" rx="38" ry="24" fill="var(--rouge)" />
      <circle cx="60" cy="48" r="22" fill="var(--rouge)" />
      <path d="M38 40C22 32 20 16 34 16 44 16 44 32 42 42Z" fill="var(--kaolin)" />
      <path d="M82 40C98 32 100 16 86 16 76 16 76 32 78 42Z" fill="var(--kaolin)" />
      <circle cx="51" cy="50" r="4" fill="var(--encre)" />
      <circle cx="69" cy="50" r="4" fill="var(--encre)" />
    </svg>
  );
}
