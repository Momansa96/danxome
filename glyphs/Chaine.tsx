import { CADRE, type ProprietesDeGlyphe } from './types';

/**
 * La traite. Trois maillons, rien d'autre.
 *
 * Le cahier des charges demande qu'elle soit mentionnée et jamais montrée : pas de figure
 * humaine, pas de nombre, pas de récompense. Un maillon se lit sans qu'on ait à dessiner
 * qui le porte.
 */
export function Chaine({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path
        fillRule="evenodd"
        d="M18 34a18 24 0 1 0 36 0 18 24 0 1 0-36 0Zm9 0a9 15 0 1 0 18 0 9 15 0 1 0-18 0Z"
        fill="var(--encre)"
      />
      <path
        fillRule="evenodd"
        d="M42 60a18 24 0 1 0 36 0 18 24 0 1 0-36 0Zm9 0a9 15 0 1 0 18 0 9 15 0 1 0-18 0Z"
        fill="var(--encre)"
      />
      <path
        fillRule="evenodd"
        d="M66 86a18 24 0 1 0 36 0 18 24 0 1 0-36 0Zm9 0a9 15 0 1 0 18 0 9 15 0 1 0-18 0Z"
        fill="var(--encre)"
      />
    </svg>
  );
}
