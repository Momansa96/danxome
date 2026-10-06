import { CADRE, type ProprietesDeGlyphe } from './types';

/** La barre qui déferle sur la côte, et que les pirogues franchissaient. */
export function Vague({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M4 90c20-6 28-30 14-48 26 2 34 26 28 48Z" fill="var(--indigo)" />
      <path d="M46 90c24-6 32-36 16-56 30 4 40 32 32 56Z" fill="var(--indigo)" />
      <rect x="2" y="88" width="116" height="16" rx="7" fill="var(--kaolin)" />
    </svg>
  );
}
