/**
 * Lecteur des fiches de bible.
 *
 * La bible est la seule source de vérité historique du jeu (décision D-07), et ses
 * fiches sont des documents Markdown dont les entrées vivent dans des blocs `yaml`.
 *
 * Le lecteur ne couvre que la forme documentée dans `bible/README.md` : une liste
 * d'entrées, un champ par ligne, une valeur sur une seule ligne. Tout le reste est
 * refusé au lieu d'être deviné. C'est volontaire et c'est le point important : un
 * lecteur permissif ferait passer une entrée mal écrite pour une entrée valide, et une
 * carte citerait alors une source qui ne dit pas ce qu'elle prétend. Mieux vaut un
 * échec bruyant qu'une fausse affirmation historique.
 *
 * Deux limites assumées, à tenir en tête en écrivant une fiche : un commentaire de fin
 * de ligne commence par une espace suivie d'un dièse, et une valeur ne se continue pas
 * sur la ligne suivante.
 */

/** Motif stable, greppable, pour l'alerte. */
export const BIBLE_ILLISIBLE = 'BIBLE_ILLISIBLE';

export type StatutBible = 'atteste' | 'tradition' | 'debattu';

const STATUTS: readonly string[] = ['atteste', 'tradition', 'debattu'];

export interface Entree {
  id: string;
  enonce: string;
  statut: StatutBible;
  source: string;
  /** L'autre version, quand les sources divergent. Obligatoire si le statut est debattu. */
  variante: string | null;
  /** Nuance, doute de lecture, renvoi. Facultatif : une entrée peut ne pas en porter. */
  note: string | null;
  /** Nom et date du relecteur. Null tant qu'aucun humain compétent n'a relu. */
  verifie_par: string | null;
}

const OBLIGATOIRES: readonly string[] = ['id', 'enonce', 'statut', 'source'];
/** Attendus dans chaque entrée, mais dont la valeur peut être null. */
const NULLABLES: readonly string[] = ['variante', 'verifie_par'];
/** Peuvent manquer tout à fait. */
const FACULTATIFS: readonly string[] = ['note'];
const CHAMPS = new Set([...OBLIGATOIRES, ...NULLABLES, ...FACULTATIFS]);

const ENTREE = /^-\s+([a-z_]+):\s*(.*)$/;
const CHAMP = /^\s+([a-z_]+):\s*(.*)$/;

interface EnCours {
  valeurs: Map<string, string | null>;
  ligne: number;
}

export function lireFiche(texte: string, fichier: string): Entree[] {
  const entrees: Entree[] = [];
  const vus = new Set<string>();
  let dansFence = false;
  let fenceYaml = false;
  let enCours: EnCours | null = null;

  const refuser = (ligne: number, quoi: string): never => {
    throw new Error(`${BIBLE_ILLISIBLE} : ${fichier}, ligne ${ligne} — ${quoi}`);
  };

  const clore = () => {
    if (enCours === null) return;
    const entree = assembler(enCours, (quoi) => refuser(enCours?.ligne ?? 0, quoi));
    if (vus.has(entree.id)) {
      refuser(enCours.ligne, `l'identifiant « ${entree.id} » est déjà porté par une autre entrée`);
    }
    vus.add(entree.id);
    entrees.push(entree);
    enCours = null;
  };

  texte.split('\n').forEach((brute, index) => {
    const ligne = index + 1;

    if (brute.trimStart().startsWith('```')) {
      if (dansFence) {
        if (fenceYaml) clore();
        dansFence = false;
        fenceYaml = false;
      } else {
        dansFence = true;
        fenceYaml = brute.trim() === '```yaml';
      }
      return;
    }
    if (!dansFence || !fenceYaml) return;

    const nue = sansCommentaire(brute);
    if (nue.trim() === '') return;

    const debut = ENTREE.exec(nue);
    if (debut !== null) {
      clore();
      enCours = { valeurs: new Map(), ligne };
      poser(enCours, debut, ligne, refuser);
      return;
    }

    const champ = CHAMP.exec(nue);
    if (champ === null) {
      refuser(ligne, `ni une entrée (« - champ: valeur ») ni un champ (« champ: valeur ») : « ${nue.trim()} »`);
      return;
    }
    if (enCours === null) {
      refuser(ligne, `le champ « ${champ[1] ?? ''} » est posé avant toute entrée`);
      return;
    }
    poser(enCours, champ, ligne, refuser);
  });

  if (dansFence && fenceYaml) clore();
  return entrees;
}

/** Les identifiants citables par une carte, un verso, le carnet ou une fiche de lieu. */
export function identifiants(entrees: readonly Entree[]): Set<string> {
  return new Set(entrees.map((entree) => entree.id));
}

/**
 * Le statut de chaque entrée, pour que le validateur confronte une carte à sa source.
 *
 * Séparé de `identifiants` : citer une entrée et en reprendre la force sont deux
 * contrôles différents, et le second n'existait pas.
 */
export function statutsDeBible(entrees: readonly Entree[]): Map<string, StatutBible> {
  return new Map(entrees.map((entree) => [entree.id, entree.statut]));
}

/** Un commentaire commence par une espace suivie d'un dièse ; un dièse collé est une valeur. */
function sansCommentaire(ligne: string): string {
  const des = ligne.indexOf(' #');
  return des === -1 ? ligne : ligne.slice(0, des);
}

function poser(
  enCours: EnCours,
  trouve: RegExpExecArray,
  ligne: number,
  refuser: (ligne: number, quoi: string) => never,
): void {
  const champ = trouve[1] ?? '';
  const valeur = (trouve[2] ?? '').trim();

  if (!CHAMPS.has(champ)) {
    refuser(ligne, `le champ « ${champ} » n'existe pas dans la forme documentée`);
  }
  if (enCours.valeurs.has(champ)) {
    refuser(ligne, `le champ « ${champ} » est posé deux fois dans la même entrée`);
  }
  if (valeur === '') {
    refuser(ligne, `le champ « ${champ} » est vide`);
  }
  if (valeur === 'null' && OBLIGATOIRES.includes(champ)) {
    refuser(ligne, `le champ « ${champ} » est obligatoire et ne peut pas être null`);
  }
  if (champ === 'statut' && !STATUTS.includes(valeur)) {
    refuser(ligne, `le statut « ${valeur} » n'est pas l'un des trois admis : ${STATUTS.join(', ')}`);
  }

  enCours.valeurs.set(champ, valeur === 'null' ? null : valeur);
}

function assembler(enCours: EnCours, refuser: (quoi: string) => never): Entree {
  for (const champ of [...OBLIGATOIRES, ...NULLABLES]) {
    if (!enCours.valeurs.has(champ)) refuser(`le champ « ${champ} » manque à cette entrée`);
  }
  // Règle du README de la bible : « debattu » annonce que les sources se contredisent.
  // Sans la version concurrente, l'entrée annonce un désaccord qu'elle ne montre pas, et
  // le carnet du joueur, qui doit afficher les deux versions, n'a rien à montrer.
  if (enCours.valeurs.get('statut') === 'debattu' && enCours.valeurs.get('variante') === null) {
    refuser("le statut « debattu » exige une variante : l'autre version des sources");
  }
  const lire = (champ: string): string => {
    const valeur = enCours.valeurs.get(champ);
    if (valeur === undefined || valeur === null) refuser(`le champ « ${champ} » est absent`);
    return valeur;
  };
  return {
    id: lire('id'),
    enonce: lire('enonce'),
    statut: lire('statut') as StatutBible,
    source: lire('source'),
    variante: enCours.valeurs.get('variante') ?? null,
    note: enCours.valeurs.get('note') ?? null,
    verifie_par: enCours.valeurs.get('verifie_par') ?? null,
  };
}
