import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le rythme daoula, donné au tambourinaire adja (bible : houegbadja/tambour-daoula). */
export function Tambour({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M30 30H90L82 100H38Z" fill="var(--argile)" />
      <ellipse cx="60" cy="30" rx="30" ry="11" fill="var(--kaolin)" />
      <rect x="38" y="52" width="44" height="7" fill="var(--encre)" />
    </svg>
  );
}
