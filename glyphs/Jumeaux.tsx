import { CADRE, type ProprietesDeGlyphe } from './types';

/** Akaba et Hangbè, désignés héritiers ensemble (bible : houegbadja/jumeaux). */
export function Jumeaux({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <circle cx="38" cy="36" r="16" fill="var(--kaolin)" />
      <path d="M18 108V78a20 20 0 0 1 40 0v30Z" fill="var(--kaolin)" />
      <circle cx="82" cy="36" r="16" fill="var(--jaune)" />
      <path d="M62 108V78a20 20 0 0 1 40 0v30Z" fill="var(--jaune)" />
    </svg>
  );
}
