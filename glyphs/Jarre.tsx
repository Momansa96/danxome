import type { SVGProps } from 'react';

/** La jarre percée, emblème du jeu. Esquisse de principe, à redessiner en semaine 2. */
export function Jarre(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 130" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M42 10H78V24C106 36 114 64 105 90C98 111 80 124 60 124C40 124 22 111 15 90C6 64 14 36 42 24Z"
        fill="var(--jaune)"
      />
      <rect x="36" y="4" width="48" height="12" rx="5" fill="var(--rouge)" />
      <g fill="var(--noir)">
        <circle cx="38" cy="62" r="7" />
        <circle cx="63" cy="48" r="7" />
        <circle cx="85" cy="68" r="7" />
        <circle cx="50" cy="92" r="7" />
        <circle cx="76" cy="98" r="7" />
      </g>
    </svg>
  );
}
