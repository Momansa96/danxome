# La bible historique

La bible est la seule source de vérité historique du jeu (décision D-07). Le jeu n'affirme rien d'historique qui ne figure pas ici. Les cartes, les versos, le carnet et les fiches de lieux citent une entrée par son identifiant, et la validation échoue si l'identifiant n'existe pas.

## Une fiche par règne

| Fichier | Règne | État |
| --- | --- | --- |
| `houegbadja.md` | Houégbadja | Première version le 6 octobre, non relue par un historien |
| `agadja.md` | Agadja | Première version le 6 octobre, non relue par un historien |
| `ghezo.md` | Ghézo | À écrire le jeudi 15 octobre |
| `behanzin.md` | Béhanzin | À écrire le lundi 19 octobre |
| `hangbe.md` | Hangbè | À écrire le mercredi 21 octobre |

## La forme d'une entrée

```yaml
- id: ghezo/oyo-1823
  enonce: Ghézo met fin au tribut versé à Oyo en 1823.
  statut: atteste        # atteste | tradition | debattu
  source: sigle de la source et page
  variante: null         # l'autre version, obligatoire si le statut est debattu
  note: null             # facultatif : nuance, doute de lecture, renvoi
  verifie_par: null      # nom et date, tant qu'aucun humain compétent n'a relu
```

## Les sources, par rang

Aucun ouvrage unique n'arbitre. La règle a changé le 6 octobre (décision D-07, journal du cahier des charges). Le motif n'est pas un défaut d'accès — l'ouvrage du Getty a été lu depuis — mais sa nature : c'est un livre de conservation, pas une monographie d'histoire, et le règne de Houégbadja y tient en un paragraphe. Il garde le rang 3, pour ce qu'il traite réellement.

| Rang | Sources | Servent à |
| --- | --- | --- |
| 1 | Travaux d'historiens en accès libre, béninois en priorité | Les entrées `atteste` |
| 2 | Le Hérissé, *L'ancien royaume du Dahomey*, 1911, Gallica ark:/12148/bpt6k209284r | Les entrées `tradition` |
| 3 | Piqué et Rainer, *Palace Sculptures of Abomey*, Getty | Les bas-reliefs et les emblèmes |

Wikipédia et les sites de voyage servent à trouver des sources, jamais de source.

## Les statuts

- `atteste` : un travail de rang 1 l'affirme comme un fait, ou l'auteur d'une source le constate lui-même sur place. Une source de rang 3 vaut `atteste` **à l'intérieur de ce qu'elle déclare traiter**, et là seulement : pour GET, les emblèmes, les devises et les bas-reliefs. Hors de ce champ, sa version se note en `variante` sans déloger une source de rang supérieur.
- `tradition` : rapporté comme récit, sans autre preuve.
- `debattu` : les sources lues se contredisent. Le champ `variante` donne l'autre version.

## Les règles

1. Une entrée par fait ou par épisode.
2. Quand deux sources de rang 1 se contredisent, l'entrée garde les deux versions et le carnet du joueur aussi. Quand une source de rang 1 contredit Le Hérissé, la version de rang 1 passe dans `enonce` et l'autre dans `variante`.
3. Une attribution à un roi rapportée par la seule tradition reste `tradition`, même si l'institution elle-même est attestée. La nuance va dans `note`.
4. Les dates de règne s'affichent toujours avec « vers ».
5. L'orthographe des noms suit `_conventions.md`, sans exception.
6. Aucune entrée n'est écrite de mémoire : elle part d'une source ouverte sous les yeux. Ce qui n'est pas sourcé va dans la section « Ce qui manque » de la fiche, pas dans une entrée.
7. Chaque fiche liste ses sources avec un sigle, signale les biais connus et les pages estimées.
