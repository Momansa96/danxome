import type { ReactNode } from 'react';

/**
 * Une niche : un rectangle en creux dans le mur de terre (cahier des charges, section 8).
 *
 * L'ombre est portée **en haut**, pas en bas. C'est ce qui donne le creux : une ombre
 * basse donnerait un relief saillant, l'inverse exact de ce qu'une niche est.
 *
 * Elle sert à trois endroits : la carte en jeu, le bas-relief de fin de règne, et les
 * cases du mur du palais. Un seul composant, donc un seul creux.
 */
export function Niche({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className === undefined ? 'niche' : `niche ${className}`}>{children}</div>;
}
