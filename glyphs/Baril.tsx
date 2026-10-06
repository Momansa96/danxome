import { CADRE, type ProprietesDeGlyphe } from './types';

/** Le baril de poudre, prélevé sur chaque échange. */
export function Baril({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M34 16h52c8 22 8 66 0 88H34c-8-22-8-66 0-88Z" fill="var(--argile)" />
      <rect x="26" y="34" width="68" height="10" rx="4" fill="var(--encre)" />
      <rect x="26" y="76" width="68" height="10" rx="4" fill="var(--encre)" />
    </svg>
  );
}
