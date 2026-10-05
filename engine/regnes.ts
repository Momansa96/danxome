/**
 * La dynastie telle que la version 1 la joue (cahier des charges, section 5).
 *
 * Les durées sont des règles de jeu, pas du contenu rédactionnel : elles vivent donc
 * ici et non dans content/. Le validateur du contenu s'en sert pour refuser une carte
 * d'histoire posée à une saison qui n'existe pas.
 */
export interface Regne {
  id: string;
  saisons: number;
}

/** Les quatre règnes joués dans l'ordre. */
export const REGNES: readonly Regne[] = [
  { id: 'houegbadja', saisons: 36 },
  { id: 'agadja', saisons: 36 },
  { id: 'ghezo', saisons: 36 },
  { id: 'behanzin', saisons: 24 },
];

/** Le règne secret, hors de l'ordre de la dynastie. */
export const REGNE_SECRET: Regne = { id: 'hangbe', saisons: 16 };

export const TOUS_LES_REGNES: readonly Regne[] = [...REGNES, REGNE_SECRET];

export function saisonsDu(id: string): number | null {
  return TOUS_LES_REGNES.find((regne) => regne.id === id)?.saisons ?? null;
}
