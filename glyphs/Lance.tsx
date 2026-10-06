import { CADRE, type ProprietesDeGlyphe } from './types';

/** La lance, arme des premiers règnes avec la hache. */
export function Lance({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="55" y="30" width="10" height="84" rx="5" fill="var(--argile)" />
      <path d="M60 4 78 36H42Z" fill="var(--kaolin)" />
    </svg>
  );
}
