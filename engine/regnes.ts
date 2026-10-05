/**
 * La dynastie telle que la version 1 la joue (cahier des charges, section 5).
 *
 * Les durées sont des règles de jeu, pas du contenu rédactionnel : elles vivent donc
 * ici et non dans content/. Le validateur du contenu s'en sert pour refuser une carte
 * d'histoire posée à une saison qui n'existe pas.
 */
/**
 * Une entrée de la dynastie : ce qu'on sait d'un règne avant d'avoir ses cartes.
 *
 * À ne pas confondre avec `Regne` de paquet.ts, qui est ce règne muni de son paquet,
 * tel que le moteur le joue.
 */
export interface Dynastie {
  id: string;
  /** Orthographe fixée par bible/_conventions.md. Un nom propre ne se traduit pas. */
  nom: string;
  saisons: number;
}

/** Les quatre règnes joués dans l'ordre. */
export const REGNES: readonly Dynastie[] = [
  { id: 'houegbadja', nom: 'Houégbadja', saisons: 36 },
  { id: 'agadja', nom: 'Agadja', saisons: 36 },
  { id: 'ghezo', nom: 'Ghézo', saisons: 36 },
  { id: 'behanzin', nom: 'Béhanzin', saisons: 24 },
];

/** Le règne secret, hors de l'ordre de la dynastie. */
export const REGNE_SECRET: Dynastie = { id: 'hangbe', nom: 'Hangbè', saisons: 16 };

export const TOUS_LES_REGNES: readonly Dynastie[] = [...REGNES, REGNE_SECRET];

export function saisonsDu(id: string): number | null {
  return TOUS_LES_REGNES.find((regne) => regne.id === id)?.saisons ?? null;
}
