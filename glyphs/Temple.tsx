import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le temple d'un vôdoun : une case au toit de chaume, dans un bois. */
export function Temple({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M60 8 110 58H10Z" fill="var(--argile)" />
      <path d="M24 58h72v46H24Z" fill="var(--kaolin)" />
      <path d="M48 72h24v32H48Z" fill="var(--encre)" />
    </svg>
  );
}
