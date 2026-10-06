import { CADRE, type ProprietesDeGlyphe } from './types';

/** L'huile de palme, dont Ghézo fit la richesse du royaume. */
export function HuileDePalme({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M38 36h44l8 54a14 14 0 0 1-14 16H44a14 14 0 0 1-14-16Z" fill="var(--argile)" />
      <path d="M34 70h52l4 20a14 14 0 0 1-14 16H44a14 14 0 0 1-14-16Z" fill="var(--jaune)" />
      <rect x="44" y="16" width="32" height="22" rx="8" fill="var(--encre)" />
    </svg>
  );
}
