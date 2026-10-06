import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le comptoir européen de la côte, d'où partaient les navires. */
export function Fort({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M12 44h96v62H12Z" fill="var(--kaolin)" />
      <path d="M12 44V28h16v10h16V28h16v10h16V28h16v10h16v16Z" fill="var(--kaolin)" />
      <rect x="48" y="74" width="24" height="32" fill="var(--encre)" />
      <rect x="24" y="60" width="14" height="14" fill="var(--encre)" />
      <rect x="82" y="60" width="14" height="14" fill="var(--encre)" />
    </svg>
  );
}
