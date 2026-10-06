import { CADRE, type ProprietesDeGlyphe } from './types';

/**
 * La jarre percée, emblème du jeu : ce qu'on remplit sans jamais pouvoir le garder plein.
 *
 * Mise au cadre commun le 6 octobre. Elle avait été dessinée avant que le contrat des
 * glyphes existe : son cadre n'était pas carré, elle ne se composait donc pas avec les
 * autres, et elle se taisait par un attribut que le contrôle de charte ne reconnaissait pas.
 */
export function Jarre({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path
        d="M42 12H78V26C104 37 112 62 103 85 96 104 79 115 60 115 41 115 24 104 17 85 8 62 16 37 42 26Z"
        fill="var(--jaune)"
      />
      <rect x="36" y="5" width="48" height="12" rx="5" fill="var(--rouge)" />
      <circle cx="38" cy="60" r="7" fill="var(--noir)" />
      <circle cx="63" cy="47" r="7" fill="var(--noir)" />
      <circle cx="85" cy="65" r="7" fill="var(--noir)" />
      <circle cx="50" cy="88" r="7" fill="var(--noir)" />
      <circle cx="76" cy="94" r="7" fill="var(--noir)" />
    </svg>
  );
}
