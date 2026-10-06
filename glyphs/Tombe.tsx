import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le tombeau, où chaque roi demeure et reçoit les offrandes. */
export function Tombe({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M20 108V52a40 40 0 0 1 80 0v56Z" fill="var(--argile)" />
      <path d="M44 108V70a16 16 0 0 1 32 0v38Z" fill="var(--encre)" />
      <rect x="14" y="100" width="92" height="10" rx="4" fill="var(--kaolin)" />
    </svg>
  );
}
