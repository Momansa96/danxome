import { CADRE, type ProprietesDeGlyphe } from './types';

/** Les hautes herbes : la surprise domine dans la tactique dahoméenne. */
export function Embuscade({ className, titre }: ProprietesDeGlyphe) {
  return (
    <svg
      viewBox={CADRE}
      className={className}
      {...(titre === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': titre })}
    >
      <path d="M18 112C14 76 22 48 34 26c2 36-2 60-6 86Z" fill="var(--jaune)" />
      <path d="M44 112C40 70 50 40 62 16c2 42-6 72-10 96Z" fill="var(--argile)" />
      <path d="M72 112C70 78 80 50 94 30c0 38-10 60-14 82Z" fill="var(--jaune)" />
    </svg>
  );
}
