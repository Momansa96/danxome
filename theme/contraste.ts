/**
 * Mesure des contrastes de la charte (cahier des charges, section 8).
 *
 * Les couleurs ne sont pas recopiées ici : elles se lisent dans `app/globals.css`, qui
 * reste la seule source. Une table de couleurs tenue à la main passe le premier test puis
 * ment silencieusement à la première retouche — exactement le piège que la section 7 des
 * conventions décrit.
 *
 * La formule est celle des WCAG 2 : luminance relative, puis rapport entre la plus claire
 * et la plus sombre, augmentées de 0,05.
 */

export interface Couleur {
  r: number;
  g: number;
  b: number;
}

/** Motif stable pour l'alerte : une couleur illisible est une erreur de charte. */
export const COULEUR_ILLISIBLE = 'CHARTE_COULEUR_ILLISIBLE';

/** Seuil des WCAG pour le texte courant. Le cahier le reprend en section 8. */
export const SEUIL_TEXTE_COURANT = 4.5;

export function lireHexadecimal(valeur: string): Couleur {
  const nu = valeur.trim().replace(/^#/, '');
  const etendu = nu.length === 3 ? [...nu].map((c) => c + c).join('') : nu;
  if (!/^[0-9a-fA-F]{6}$/.test(etendu)) {
    throw new Error(`${COULEUR_ILLISIBLE} : « ${valeur} » n'est pas une couleur hexadécimale`);
  }
  return {
    r: parseInt(etendu.slice(0, 2), 16),
    g: parseInt(etendu.slice(2, 4), 16),
    b: parseInt(etendu.slice(4, 6), 16),
  };
}

/** Luminance relative des WCAG 2, entre 0 (noir) et 1 (blanc). */
export function luminance({ r, g, b }: Couleur): number {
  const canal = (brut: number): number => {
    const c = brut / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
}

/** Rapport de contraste, de 1 (identiques) à 21 (noir sur blanc). Arrondi au dixième. */
export function contraste(premiere: Couleur, seconde: Couleur): number {
  const a = luminance(premiere);
  const b = luminance(seconde);
  const brut = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return Math.round(brut * 10) / 10;
}

/**
 * Les jetons de couleur déclarés dans `:root`, lus tels qu'ils sont écrits.
 *
 * Seules les valeurs hexadécimales sont retenues : un jeton qui renvoie à un autre
 * (`var(...)`) n'est pas une couleur et n'a pas de contraste à mesurer.
 */
export function jetonsDeCouleur(css: string): Map<string, Couleur> {
  const racine = /:root\s*\{([\s\S]*?)\}/.exec(css);
  if (racine === null) {
    throw new Error(`${COULEUR_ILLISIBLE} : aucun bloc :root dans la feuille de style`);
  }
  const jetons = new Map<string, Couleur>();
  for (const ligne of (racine[1] ?? '').split('\n')) {
    const trouve = /^\s*--([a-z-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/.exec(ligne);
    if (trouve !== null) jetons.set(trouve[1] ?? '', lireHexadecimal(trouve[2] ?? ''));
  }
  return jetons;
}
