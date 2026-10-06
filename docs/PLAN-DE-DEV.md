# Plan de développement jusqu'à la version 1

Établi le 5 octobre 2026. Sortie visée : lundi 2 novembre 2026.

Le cahier des charges dit *quoi* construire et *quand* (section 12). Ce plan dit *dans
quel ordre exécutable*, et surtout *à quoi on reconnaît qu'un lot est fini*. En cas de
contradiction, le cahier l'emporte.

## Avancement au 6 octobre 2026, au soir

Tout ce qui suit est dans `main` et poussé. Chaque lot est parti d'une branche dédiée,
supprimée après son merge.

| Lot | État |
| --- | --- |
| 0 — Première installation | Fait |
| 1 — Le moteur | Fait |
| 2 — Validateur de contenu | Fait |
| 3 — Bible de Houégbadja | Fait — 42 entrées sourcées, plus 36 pour Agadja |
| 3 bis — Les quarante cartes de Houégbadja | Fait — ce lot manquait au plan, voir ci-dessous |
| 4 — Écran de jeu | Fait |
| 5 — Sauvegarde et tutoriel | Fait |
| 6 — Charte et composants | Fait — contrastes mesurés, soixante glyphes dessinés |
| 11 — Simulateur | Outil fait ; le rapport tient ses cibles sur le seul règne écrit |

**Le plan avait un trou.** Aucun lot ne couvrait la rédaction des cartes d'un règne : le
lot 3 s'arrêtait à la fiche de bible, et le lot 7 commençait à Agadja. Houégbadja serait
donc resté sans cartes, et le jeu tournait encore sur six scènes de démonstration
inventées. Le lot 3 bis comble ce trou ; les lots 7, 8, 12 et 13 portent déjà, eux, les
cartes de leur règne.

**Deux règles du cahier étaient inapplicables, et les cartes l'ont révélé.** Le plafond de
35 % par fin s'appliquait au règne accompli, ce qui rendait les trois cibles par profil
arithmétiquement inatteignables : aucun paquet n'aurait jamais passé le contrôle
d'équilibre. Puis la cible du profil prudent, 60 à 80 %, s'est révélée incompatible avec
celle du joueur au hasard — quand l'une est tenue, l'autre est à 1 %. Les deux sont
corrigées dans le cahier, versions 1.3 et 1.4, avec la mesure qui les motive. Leçon pour
la suite : un jeu de règles peut être impeccable pris règle par règle et impossible pris
ensemble, et seul un test qui éprouve le cas le plus favorable le voit.

**Ce qui tourne aujourd'hui.** Houégbadja se joue de bout en bout à 390 px, sur un paquet
sourcé entrée par entrée ; la partie survit au rechargement ; l'accueil mène au jeu ; le
validateur, les contrastes, le registre des glyphes et les cibles d'équilibre sont tenus
par la CI. L'anglais garde la démonstration en attendant le lot 14.

**Ce qui reste bloqué, et par quoi.** Les lots 7, 8, 12 et 13 attendent les fiches de
bible de leurs règnes, et celles-ci attendent une source béninoise de rang 1. Le lot 15
attend l'état d'ouverture des sept sites. Les jalons attendent un vrai téléphone.

## Comment ce plan s'exécute

Un lot = une branche = une pull request = un merge, puis la branche est supprimée.

Chaque lot porte quatre choses, et aucune n'est décorative :

- **Préconditions** : ce qui doit exister avant. Un lot dont la précondition manque ne
  se commence pas, il se signale.
- **Critère de fin** : une commande qui prouve le résultat. Pas « ça marche », une sortie
  de commande. Tant qu'elle ne passe pas, le lot n'est pas fini.
- **Ce que je ne peux pas faire seul** : nommé par lot, pour que le blocage se voie avant
  d'y arriver, pas dedans.
- **Test qui tombe d'abord** : le test s'écrit avant le correctif et on le voit échouer.
  Un test qui n'a jamais échoué ne prouve rien.

`npm run verifier` passe avant chaque commit. Aucun lot n'est fini sur un `verifier` rouge.

## Ce que « en automatique » veut dire, et ce qu'il ne veut pas

Ce plan est fait pour être suivi lot après lot avec le minimum d'aller-retour. Il ne peut
pas se dérouler sans toi, et mieux vaut le savoir maintenant :

| Ce que je fais seul | Ce qui n'avance que par toi |
| --- | --- |
| Code, tests, validateur, simulateur, écrans, composants, traduction technique | Relever la chronologie dans l'ouvrage de référence (section 4 du cahier) |
| Rédiger les cartes **à partir d'une fiche de bible existante** | Écrire ou valider les fiches de bible, seule source autorisée |
| Préparer le déploiement | Créer le dépôt distant, brancher Vercel et le domaine |
| Mettre les polices en place | Fournir ou autoriser le téléchargement des fichiers de police |
| Vérifier à 390 px dans un navigateur | Essayer sur un vrai Android et un vrai iPhone |
| Écrire les textes de devise | Faire dire le fon par une vraie personne (décision D-12) |
| Signaler ce qui dévie | Trancher, relire les cartes, arbitrer les idées le dimanche |

**Le verrou principal n'est pas le code, c'est la bible.** Les 174 cartes ne peuvent pas
s'écrire avant les fiches. Deux fiches existent — Houégbadja et Agadja — et elles ont
suffi à écrire les quarante premières cartes. Les trois suivantes butent sur autre chose
que le temps : il leur manque une source béninoise de rang 1, sans laquelle leurs entrées
resteraient toutes en `tradition`, c'est-à-dire adossées au seul récit recueilli par un
administrateur colonial en 1911.

---

## Lot 0 — Première installation

Débloque tout le reste : sans `package-lock.json`, le contrôle automatique échoue, parce
que `npm ci` et le cache npm l'exigent tous les deux.

- **Branche** : `chore/premiere-installation`
- **Préconditions** : aucune.
- **Travail** : installer les dépendances comme le README le décrit, figer les versions,
  constater que les quatre contrôles passent.
- **Critère de fin** : `npm run verifier` sort en 0, et `package-lock.json` est commité.
- **Ce que je ne peux pas faire seul** : rien, mais l'installation écrit dans
  `node_modules` et joint le réseau : je demande avant.

## Lot 1 — Le moteur : jouer, tirer, finir

Le cœur. Tant qu'il n'existe pas, aucun écran ne peut être branché sur autre chose qu'une
maquette morte.

- **Branche** : `feat/moteur-jouer`
- **Préconditions** : lot 0.
- **Travail** : `engine/jouer.ts` (la fonction pure `jouer(etat, choix)`), `engine/paquet.ts`
  (cartes d'histoire aux saisons fixes, cartes de cour tirées avec `hasard.ts`, filtrage par
  `requiert` et `exclut`), `engine/fins.ts` (accompli, brisé, débordé).
- **Test qui tombe d'abord** : la même graine et la même suite de choix redonnent le même
  état ; un niveau à 0 finit le règne en « brisé » ; un niveau à 100 en « débordé » ; la
  Mémoire ne finit jamais un règne ; l'héritage reste borné entre 30 et 70.
- **Critère de fin** : `npm run test` vert, et aucun `any` dans `engine/`.
- **Ce que je ne peux pas faire seul** : rien.

## Lot 2 — Schéma de contenu et validateur

Avant d'écrire une seule carte, de quoi refuser une carte fausse.

- **Branche** : `feat/validateur-de-contenu`
- **Préconditions** : lot 1 pour les types.
- **Travail** : `scripts/valider.ts` — format, longueurs (160 et 28 caractères), pas de
  statut `atteste` ou `tradition` sans `source`, identifiant de bible qui existe vraiment,
  traductions manquantes. Branché dans `npm run verifier` et donc dans la CI.
- **Test qui tombe d'abord** : une carte `atteste` sans source est refusée ; une carte dont
  la source pointe une entrée de bible inexistante est refusée ; un texte à 161 caractères
  est refusé.
- **Critère de fin** : le validateur refuse les trois cas ci-dessus et accepte une carte
  correcte. Écrit sans ajouter de dépendance : une bibliothèque de schéma pour une seule
  fonction se remplace par cette fonction.
- **Ce que je ne peux pas faire seul** : rien.

## Lot 3 — Bible de Houégbadja

**Lot bloquant pour tout le contenu.**

- **Branche** : `feat/bible-houegbadja`
- **Préconditions** : la chronologie relevée dans l'ouvrage de référence. Sans elle, je ne
  peux pas écrire une entrée : le jeu n'affirme rien qui ne figure pas dans `bible/`, et
  une entrée inventée violerait la décision D-07.
- **Travail** : la fiche, une dizaine d'entrées sourcées au format de la section 4, dont les
  trois institutions de la mécanique de fondation.
- **Critère de fin** : le validateur passe, chaque entrée a un `statut` et une `source`, et
  `verifie_par` reste vide — c'est honnête, personne n'a encore relu.
- **Ce que je ne peux pas faire seul** : la chronologie. C'est à toi, ou alors donne-moi le
  PDF et l'autorisation de le lire.

## Lot 3 bis — Les quarante cartes de Houégbadja

**Ce lot manquait au plan.** Le lot 3 s'arrête à la fiche de bible et le lot 7 commence à
Agadja : personne n'écrivait les cartes du premier règne. Les règnes suivants portent les
leurs dans leur propre lot ; celui-ci rattrape Houégbadja.

- **Branche** : `feat/cartes-houegbadja` · **Préconditions** : lots 2, 3 et 6.
- **Travail** : dix cartes d'histoire à saison fixe dans l'ordre du récit, trente cartes de
  cour, dont les trois institutions de la mécanique de fondation et deux paires
  conditionnées à leurs marques. Branchement du paquet sur l'écran de jeu.
- **Test qui tombe d'abord** : une carte « attesté » adossée à une entrée que la bible
  donne pour tradition est refusée. Sans ce contrôle, le verso présente au joueur un récit
  comme un fait, et c'est précisément ce que le verso promet de distinguer.
- **Critère de fin** : `npm run verifier` vert, donc validateur **et** cibles d'équilibre.
  Les cibles se mesurent sur plusieurs graines : un réglage posé sur le bord d'une cible
  repasse en échec dès qu'une autre graine décale le tirage de deux points.
- **Ce que je ne peux pas faire seul** : ta relecture des quarante cartes, étape 5 du
  circuit de la section 9 du cahier.

## Lot 4 — L'écran de jeu, brut, branché sur le moteur

- **Branche** : `feat/ecran-de-jeu`
- **Préconditions** : lots 1 et 2. Pas le lot 3 : des cartes de test suffisent.
- **Travail** : E-03 à 390 px — la jarre, la carte dans sa niche, le glissement, et le
  bouton équivalent pour chaque glissement (accessibilité). Sans habillage.
- **Test qui tombe d'abord** : un test de bout en bout joue un règne entier à 390 px.
- **Critère de fin** : le règne de test se joue du début à la fin dans un navigateur à
  390 px, et le test de bout en bout est vert.
- **Ce que je ne peux pas faire seul** : rien pour coder. Pour valider, un vrai téléphone.

## Lot 5 — Sauvegarde locale et tutoriel

- **Branche** : `feat/sauvegarde-et-tutoriel`
- **Préconditions** : lot 4.
- **Travail** : stockage local sous `danxome:v1`, reprise de partie, bouton « Effacer ma
  partie », et les trois premières cartes comme tutoriel.
- **Test qui tombe d'abord** : une partie écrite sous une clé d'une version antérieure ne
  doit ni planter ni fusionner avec une partie en cours.
- **Critère de fin** : la partie survit à la fermeture de l'onglet.

> **Jalon 1 (dim. 11 oct.)** — Houégbadja se joue du début à la fin sur ton téléphone,
> sans habillage, et la partie survit à la fermeture du navigateur. Le jalon n'est tenu
> que constaté sur un vrai téléphone, pas dans un navigateur redimensionné.

---

## Lot 6 — Charte et composants

- **Branche** : `feat/charte-et-composants`
- **Préconditions** : la maquette, reçue le 5 octobre (voir « La maquette » plus bas), et
  ses quatre écarts tranchés. Les polices aussi, sinon l'habillage se refait au lot suivant.
- **Travail** : `components/` — Niche, Jarre, Carte, Bouton (trois variantes), Statut (couleur
  **et** mot, jamais la couleur seule). Habillage de l'écran de jeu, les deux ambiances.
- **Critère de fin** : les huit rapports de contraste de la section 8 du cahier sont mesurés
  dans un test, pas à l'œil. Le jaune sur latérite reste interdit au texte courant.

## Lot 7 — Agadja et la marche vers la mer

- **Branche** : `feat/regne-agadja` · **Préconditions** : lots 3 et 6.
- **Critère de fin** : le temps fort se joue en quatre étapes ; validateur et tests verts.

## Lot 8 — Ghézo et la délégation

- **Branche** : `feat/regne-ghezo` · **Préconditions** : lot 7.
- **Test qui tombe d'abord** : un niveau délégué ne bouge que de 5 par carte pendant six
  saisons, la Cour perd 5, et une troisième délégation simultanée est refusée.

## Lot 9 — Bas-relief, devise, fin de règne

- **Branche** : `feat/bas-relief-et-devise` · **Préconditions** : lot 8.
- **Test qui tombe d'abord** : les mêmes marques donnent toujours le même bas-relief et la
  même devise. Un règne brisé perd le glyphe du niveau tombé ; un règne débordé le voit
  envahir le panneau.

## Lot 10 — Partage, mur, verso, carnet

- **Branche** : `feat/partage-et-mur` · **Préconditions** : lot 9.
- **Critère de fin** : une image part dans le menu de partage du téléphone, et le repli
  « enregistrer » existe quand le téléphone ne sait pas partager un fichier.

## Lot 11 — Héritage et simulateur

- **Branche** : `feat/simulateur` · **Préconditions** : lots 7, 8 et 9.
- **Travail** : `scripts/simuler.ts`, dix mille parties par règne, trois profils.
- **Critère de fin** : le rapport tombe dans les cibles de la section 5 — aucune **façon
  de perdre** au-delà de 35 %, le règne accompli n'étant pas plafonné. Hors cibles, on
  règle les cartes, pas le rapport ; mais avant de régler quoi que ce soit, on vérifie que
  les cibles sont atteignables ensemble, ce qu'elles n'étaient pas.

> **Jalon 2 (dim. 18 oct.)** — Trois règnes s'enchaînent et un bas-relief part dans
> WhatsApp depuis un téléphone. Tenu, le lot optionnel O1 entre en semaine 3 ; sinon il
> sort de la version 1 et n'y revient pas.

---

## Lot 12 — Béhanzin

- **Branche** : `feat/regne-behanzin` · **Préconditions** : lot 11.
- **Travail** : cinq actes, l'Armée qui ne peut que baisser, l'incendie du palais,
  l'épilogue de 2021 dont le texte dépend de la Mémoire.
- **Critère de fin** : aucun chemin ne fait remonter l'Armée ; la fin est toujours la
  reddition.

## Lot 13 — Hangbè et l'effacement

- **Branche** : `feat/regne-hangbe` · **Préconditions** : lot 12.
- **Critère de fin** : le bas-relief se compose puis s'efface, et le mur garde une niche
  vide. Premier à couper en cas de retard, après le lot O1 et le son.

## Lot 14 — L'anglais

- **Branche** : `feat/traduction-anglaise` · **Préconditions** : contenu français gelé.
- **Critère de fin** : le validateur ne signale plus aucune traduction manquante.
- **Ce que je ne peux pas faire seul** : la relecture par un anglophone.

## Lot 15 — Les lieux et l'itinéraire

- **Branche** : `feat/lieux-et-itineraire` · **Préconditions** : lot 3.
- **Travail** : sept fiches dans `content/lieux.json`, aujourd'hui un tableau vide, plus
  l'écran E-10 qui reste à dessiner.
- **Ce que je ne peux pas faire seul** : l'état réel d'ouverture des sites. Une fiche qui
  annonce « ouvert » sans le savoir est une promesse faite au joueur sur place.

## Lot 16 — Le tour complet

- **Branche** : `feat/tour-complet` · **Préconditions** : lots 6 et 13.
- **Travail** : accueil, dynastie, réglages, tablette et desktop, hors ligne (manifeste et
  service worker), son coupé par défaut.
- **Critère de fin** : `/`, `/fr/` et `/en/` s'ouvrent hors ligne après une première visite.

## Lot 17 — Sources et méthode, puis gel

- **Branche** : `docs/sources-et-methode` · **Préconditions** : lot 16.
- **Critère de fin** : la page dit en une phrase qu'aucun historien n'a encore relu, tant
  que c'est vrai. Le lien « Signale une erreur » arrive dans une boîte réelle.

> **Jalon 3 (dim. 25 oct.)** — Le jeu complet tourne sur une préversion, dans les deux
> langues, et vingt personnes ont le lien. **Gel des fonctionnalités** : après cette date,
> plus que des corrections.

---

## Lot 18 — Finition

- **Branche** : `fix/finition` · **Préconditions** : les retours des testeurs.
- **Travail** : tri des retours, équilibre, seconde passe de contre-vérification sur
  **toutes** les cartes attestées, performance sur téléphone modeste, accessibilité,
  mesure d'audience, images d'aperçu des liens.
- **Critère de fin** : les quatre budgets de la section 10 sont mesurés — 150 Ko de
  JavaScript, 1,5 Mo au total, moins de 2,5 s d'affichage, 90 au Lighthouse mobile.

> **Jalon 4 (sam. 31 oct.)** — Gel du contenu, liste de mise en production cochée en
> entier. **Lancement lundi 2 novembre.**

---

## Entrées attendues de ta part, par ordre d'urgence

| Quand | Ce qu'il me faut | Lot bloqué |
| --- | --- | --- |
| ~~Fait le 5 oct.~~ | ~~L'autorisation d'installer les dépendances~~ | ~~0~~ |
| ~~Fait le 5 oct.~~ | ~~La maquette, sous une forme exploitable~~ | ~~6~~ |
| ~~Fait le 6 oct.~~ | ~~Les quatre écarts de la maquette~~ — tranchés avec le lot 6 | ~~6~~ |
| ~~Fait le 6 oct.~~ | ~~Les fichiers de police~~ — téléchargés, réduits et renommés, la licence l'imposait | ~~6~~ |
| ~~Fait le 6 oct.~~ | ~~Dépôt distant et Vercel~~ — le jeu est en ligne | ~~aucun~~ |
| ~~Fait le 6 oct.~~ | ~~La chronologie de Houégbadja~~ — Le Hérissé relevé sur Gallica, fiche écrite | ~~3~~ |
| Tout de suite | **Une source béninoise de rang 1** — Soumonni pour la traite, Ahanhanzo-Glèlè pour le reste. Sans elle, les fiches suivantes restent entièrement en `tradition` | 7, 8, 12, 13 |
| Tout de suite | Ta relecture des quarante cartes de Houégbadja, étape 5 du circuit de la section 9 | 3 bis |
| Avant le 18 oct. | Un vrai Android et un vrai iPhone pour les jalons | Jalons 1 et 2 |
| Avant le 23 oct. | L'état d'ouverture des sept sites | 15 |
| Avant le domaine | Trancher le titre, décision D-01 | Le nom de domaine |

Sur la maquette : le plus utile est un export qui porte les valeurs — couleurs, tailles,
espacements, structure — plutôt que des images seules. Avec des images, je redéduis des
valeurs approchées et l'habillage dérive de ta maquette sans que ça se voie.

## La maquette : ce qu'elle apporte, et ce que ses écarts ont donné

Source : canvas Claude Design `VZEM61wPMmrHg2qAsmpY7d`, version du 5 octobre 2026. Les
treize écrans du cahier y sont dessinés dans les trois formats — mobile 390 × 844,
tablette 820 × 1180, desktop 1440 × 900 — et l'accueil mobile est la planche `Main`.
Chaque planche porte ses valeurs exactes en style, ce qui rend le lot 6 déductible sans
approximation : couleurs, tailles, rayons, ombres, cibles tactiles.

Elle confirme la palette de la section 8 du cahier, et elle respecte trois règles
importantes sans qu'on ait eu à les rappeler : chaque glissement a son bouton équivalent,
les boutons font 48 px de haut là où le cahier en demande 44, et le niveau du Trésor
passe au rouge sous 25.

Quatre écarts étaient à trancher avant d'habiller quoi que ce soit. Les trois premiers
l'ont été avec le lot 6, le 6 octobre ; le quatrième attend le jalon 2. Aucun n'était une
erreur de la maquette, mais chacun se décidait une fois, pas carte par carte :

1. **Les polices viennent de Google Fonts.** La maquette les charge depuis
   `fonts.googleapis.com`. Le cahier impose l'inverse, section 8 : hébergées avec le site.
   Ce n'est pas un détail de performance — `docs/POLICES.md` décrit précisément le piège,
   un service qui découpe la police par plages de caractères peut faire arriver la lettre
   ɛ et son accent de deux fichiers différents, et l'accent se pose mal. Le chargement de
   la maquette ne se recopie donc pas. **Tranché** : les deux familles sont hébergées avec
   le site, réduites et renommées — la réduction en fait une version modifiée, et la
   licence OFL interdit d'en garder le nom réservé.
2. **Deux couleurs ne sont pas dans la charte** : `#7C3116` pour le fond de la niche et
   `#160802` pour le puits d'un niveau de la jarre. Elles sont justes à l'œil, mais elles
   doivent entrer dans la table de la section 8 avec leur rôle et leur contraste mesuré,
   sinon la prochaine niche sera d'une autre teinte. **Tranché** : les deux sont entrées
   dans la charte, et les contrastes ne sont plus recopiés mais mesurés depuis la feuille
   de style. La mesure a d'ailleurs révélé que l'eau de la jarre n'atteignait pas le seuil
   graphique des WCAG contre son puits ; une ligne de surface corrige le défaut.
3. **L'échelle de tailles a dérivé.** Le cahier fixe 12,5, 14, 16, 19, 26 et 48 px. La
   maquette emploie en plus 11,5, 12, 13, 15 et 21, et n'utilise jamais 26. Il faut
   choisir : élargir l'échelle du cahier, ou ramener la maquette dessus. Le 11,5 px
   mérite un regard à part, c'est petit sur un téléphone même pour un libellé. **Tranché** :
   l'échelle du cahier est élargie à dix valeurs, le 11,5 px est refusé, et les jetons sont
   nommés par leur valeur — un rang se renumérote dès qu'on insère une taille, et tous les
   appels mentent alors d'un cran.
4. **Le « dilemme du jour » est sur l'accueil.** C'est le lot optionnel O1, qui n'entre
   qu'en semaine 3 et seulement si le jalon 2 est tenu. Si O1 sort, ce bouton sort avec
   lui : prévoir l'accueil sans lui plutôt que de le retirer en vitesse le 31 octobre.
   **Encore ouvert** : l'accueil provisoire est écrit sans lui, ce qui ne coûte rien si O1
   entre et évite une reprise s'il sort.

## Les décisions encore ouvertes du cahier

Il en reste trois. L'ouvrage de référence est tranché depuis le 6 octobre : pas d'ouvrage
unique, des sources hiérarchisées par rang (cahier, D-07 et section 4).

Restent le titre (D-01), qui conditionne le nom de domaine donc l'adresse définitive ; le
nom de domaine lui-même ; et le tutoiement (D-03), déjà appliqué partout dans l'interface
et dans les quarante cartes — le reprendre coûterait maintenant une relecture complète du
contenu, pas seulement des libellés.

## Ce qui ne se coupe jamais

Même en retard, et dans cet ordre de coupe — lot O1, son, Hangbè, anglais reporté : la
contre-vérification des cartes attestées, les tests sur téléphone d'entrée de gamme, et les
règles de traitement de la traite restent. Elles ne sont pas des fonctionnalités, elles
sont la raison pour laquelle ce jeu peut se publier.
