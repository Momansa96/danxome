import type { ButtonHTMLAttributes, ReactNode } from 'react';

/**
 * Les trois variantes du cahier des charges, section 8.
 *
 * - `principal` : plein jaune sur encre noire. Une seule action principale par écran.
 * - `contour`   : contour kaolin sur fond sombre. Les actions secondaires, et les deux
 *                 choix d'une carte, qui sont équivalents et ne doivent pas se hiérarchiser.
 * - `encre`     : plein encre, pour les fonds kaolin.
 *
 * La hauteur minimale de 44 px vient de la même section : c'est la zone tactile, et elle
 * ne se négocie pas écran par écran.
 */
export type VarianteDeBouton = 'principal' | 'contour' | 'encre';

interface Proprietes extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteDeBouton;
  children: ReactNode;
}

/**
 * L'apparence d'un bouton, détachée de l'élément qui la porte.
 *
 * Un lien de navigation doit ressembler au bouton principal sans en être un : rendre un
 * `<button>` qui pousse l'historique priverait le joueur du clic du milieu, de l'ouverture
 * dans un onglet et de l'annonce « lien » du lecteur d'écran. Sans cette fonction, la
 * charte serait recopiée dans la page, et les deux apparences divergeraient à la première
 * retouche.
 */
export function classesDeBouton(variante: VarianteDeBouton, className?: string): string {
  return ['bouton', `bouton--${variante}`, className].filter(Boolean).join(' ');
}

export function Bouton({ variante = 'contour', children, className, ...reste }: Proprietes) {
  const classes = classesDeBouton(variante, className);
  return (
    <button type="button" className={classes} {...reste}>
      {children}
    </button>
  );
}
