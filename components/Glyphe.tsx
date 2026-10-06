import type { ReactNode } from 'react';

/**
 * Les deux ambiances du cahier des charges, section 8.
 *
 * - `mur` : une ombre portée imite le relief du bas-relief dans la terre.
 * - `tenture` : un liseré clair imite la couture de l'appliqué.
 *
 * Réserve assumée : le cahier décrit la couture en **pointillé**, et un filtre CSS ne sait
 * pas pointiller la silhouette d'une forme quelconque. Le liseré est donc continu pour
 * l'instant. Le jour où la couture doit vraiment se voir, elle se dessinera dans chaque
 * glyphe plutôt que par un filtre.
 */
export type Ambiance = 'mur' | 'tenture';

export function Glyphe({ ambiance, children }: { ambiance: Ambiance; children: ReactNode }) {
  return <span className={`glyphe glyphe--${ambiance}`}>{children}</span>;
}
