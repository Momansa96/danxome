import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le grand parasol royal, sous lequel seuls le roi et les dignitaires s'abritent. */
export function Parasol({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M8 58C8 30 31 10 60 10s52 20 52 48Z" fill="var(--rouge)" />
      <path d="M8 58h104l-13 14H21Z" fill="var(--jaune)" />
      <rect x="55" y="58" width="10" height="56" rx="4" fill="var(--encre)" />
    </svg>
  );
}
