import { CADRE, type ProprietesDeGlyphe } from './types';

/** Les premiers fusils, achetés par l'impôt (bible : houegbadja/impot-fusils). */
export function Fusil({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="14" y="48" width="86" height="10" rx="4" fill="var(--encre)" />
      <path d="M14 58h26l-8 42H16Z" fill="var(--argile)" />
      <rect x="52" y="58" width="10" height="20" rx="4" fill="var(--encre)" />
    </svg>
  );
}
