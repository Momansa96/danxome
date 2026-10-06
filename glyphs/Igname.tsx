import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'igname, pilée dans les mortiers de chaque demeure. */
export function Igname({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M38 12c18-8 34 6 40 28s14 50-6 66-44 2-50-22 2-64 16-72Z" fill="var(--argile)" />
      <ellipse cx="54" cy="40" rx="10" ry="7" fill="var(--kaolin)" />
      <ellipse cx="66" cy="76" rx="8" ry="6" fill="var(--kaolin)" />
    </svg>
  );
}
