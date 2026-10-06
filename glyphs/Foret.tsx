import { CADRE, type ProprietesDeGlyphe } from './types';

/** La brousse qu'une armée traverse, et où une embuscade se tient. */
export function Foret({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <rect x="22" y="88" width="9" height="20" fill="var(--encre)" />
      <rect x="58" y="82" width="10" height="26" fill="var(--encre)" />
      <rect x="92" y="92" width="9" height="16" fill="var(--encre)" />
      <path d="M26 46 6 92H46Z" fill="var(--argile)" />
      <path d="M63 18 39 86H87Z" fill="var(--argile)" />
      <path d="M96 54 78 96H114Z" fill="var(--argile)" />
    </svg>
  );
}
