import { CADRE, type ProprietesDeGlyphe } from './types';

/** Les perles, dont certaines étaient réservées au roi seul. */
export function Perles({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <circle cx="24" cy="40" r="14" fill="var(--indigo)" />
      <circle cx="60" cy="28" r="14" fill="var(--jaune)" />
      <circle cx="96" cy="40" r="14" fill="var(--indigo)" />
      <circle cx="38" cy="76" r="14" fill="var(--jaune)" />
      <circle cx="82" cy="76" r="14" fill="var(--indigo)" />
      <circle cx="60" cy="102" r="14" fill="var(--jaune)" />
    </svg>
  );
}
