import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'eau libre : Houégbadja déclare la source gratuite (bible : houegbadja/source-dido). */
export function Source({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M8 44q13-12 26 0t26 0 26 0 26 0v14q-13 12-26 0t-26 0-26 0-26 0Z" fill="var(--indigo)" />
      <path d="M8 76q13-12 26 0t26 0 26 0 26 0v14q-13 12-26 0t-26 0-26 0-26 0Z" fill="var(--indigo)" />
      <circle cx="60" cy="20" r="10" fill="var(--kaolin)" />
    </svg>
  );
}
