import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'arc des Guédévi, contre lequel les Alladahonou se battaient au casse-tête. */
export function Arc({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M88 10C52 30 52 90 88 110 66 92 60 28 88 10Z" fill="var(--argile)" />
      <rect x="84" y="10" width="6" height="100" rx="3" fill="var(--kaolin)" />
      <rect x="26" y="56" width="58" height="8" rx="4" fill="var(--kaolin)" />
      <path d="M26 60 46 46v28Z" fill="var(--encre)" />
    </svg>
  );
}
