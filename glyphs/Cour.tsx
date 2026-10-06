import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le niveau Cour de la jarre : le siège, insigne de toute dignité dahoméenne. */
export function Cour({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M18 46H102L92 62H28Z" fill="var(--argile)" />
      <rect x="30" y="62" width="12" height="46" fill="var(--encre)" />
      <rect x="78" y="62" width="12" height="46" fill="var(--encre)" />
      <rect x="24" y="30" width="72" height="12" rx="6" fill="var(--jaune)" />
    </svg>
  );
}
