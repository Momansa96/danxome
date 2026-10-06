import { CADRE, type ProprietesDeGlyphe } from './types';

/** La libation versée sur la tombe : ce qu'on offre aux morts. */
export function Libation({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M20 20h30v26a15 15 0 0 1-30 0Z" fill="var(--jaune)" />
      <path d="M42 46c14 10 18 26 16 42h-12c2-12 0-24-10-32Z" fill="var(--indigo)" />
      <path d="M18 104c0-14 14-22 32-22s32 8 32 22Z" fill="var(--argile)" />
    </svg>
  );
}
