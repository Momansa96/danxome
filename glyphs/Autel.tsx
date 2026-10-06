import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'autel de terre où l'on verse l'eau et l'alcool aux ancêtres. */
export function Autel({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M14 102c0-26 20-42 46-42s46 16 46 42Z" fill="var(--argile)" />
      <rect x="8" y="100" width="104" height="12" rx="5" fill="var(--encre)" />
      <circle cx="60" cy="40" r="16" fill="var(--kaolin)" />
    </svg>
  );
}
