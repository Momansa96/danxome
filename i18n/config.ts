export const LANGUES = ['fr', 'en'] as const;
export type Langue = (typeof LANGUES)[number];

export const LANGUE_PAR_DEFAUT: Langue = 'fr';

export const NOM_DES_LANGUES: Record<Langue, string> = {
  fr: 'Français',
  en: 'English',
};

export function estLangue(valeur: string): valeur is Langue {
  return (LANGUES as readonly string[]).includes(valeur);
}

/**
 * Choisit la langue du jeu à partir des préférences du navigateur
 * (navigator.languages). Un export statique n'a pas de serveur pour le faire :
 * la page racine appelle cette fonction côté client.
 */
export function choisirLangue(preferences: readonly string[]): Langue {
  for (const preference of preferences) {
    const code = preference.toLowerCase().split('-')[0] ?? '';
    if (estLangue(code)) return code;
  }
  return LANGUE_PAR_DEFAUT;
}
