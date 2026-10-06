import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le premier palais d'Abomey (bible : houegbadja/capitale-abomey). */
export function Palais({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M10 42 60 14 110 42V108H10Z" fill="var(--argile)" />
      <path d="M46 66H74V108H46Z" fill="var(--encre)" />
      <rect x="22" y="56" width="16" height="16" fill="var(--kaolin)" />
      <rect x="82" y="56" width="16" height="16" fill="var(--kaolin)" />
    </svg>
  );
}
