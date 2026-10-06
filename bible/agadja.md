# Agadja — fiche de bible

État : **ébauche du 6 octobre 2026, pas une fiche de travail.** Elle ne porte que deux entrées, les seules que la source disponible autorise. Les douze cartes d'histoire de ce règne ne peuvent pas s'écrire dessus : il y faut d'abord une source de rang 1 ou 2, comme pour Houégbadja.

Aucune ligne n'a été relue par un historien (`verifie_par: null` partout).

## Sources de cette fiche

| Sigle | Source | Rang | Ce qu'elle apporte |
| --- | --- | --- | --- |
| GET | Piqué et Rainer, *Palace Sculptures of Abomey*, Getty | 3 | L'emblème et la devise, et rien d'autre qui puisse fonder une entrée |

Manquent les deux rangs qui portent l'histoire : un travail d'historien en accès libre (rang 1) et Le Hérissé sur Gallica (rang 2). Tant qu'ils ne sont pas lus, cette fiche reste une ébauche.

### Deux précautions de lecture

- **Les pages imprimées.** Le fichier PDF compte six pages de plus que la pagination imprimée. Les numéros ci-dessous sont ceux **imprimés**. La méthode a été vérifiée sur cinq pages rendues, dont celles citées ici.
- **Le champ déclaré de GET.** Le Getty est au rang 3 pour les emblèmes, les devises et les bas-reliefs. Hors de ce champ, ce qu'il affirme ne fonde pas d'entrée : voir la section « Ce que GET donne hors de son champ ».

### Les statuts

- `atteste` : un travail de rang 1 l'affirme comme un fait, ou l'auteur d'une source le constate lui-même sur place. Une source de rang 3 vaut `atteste` **à l'intérieur de ce qu'elle déclare traiter**, et là seulement : pour GET, les emblèmes, les devises et les bas-reliefs. Hors de ce champ, sa version se note en `variante` sans déloger une source de rang supérieur.
- `tradition` : rapporté comme récit, sans autre preuve.
- `debattu` : les sources lues se contredisent. Le champ `variante` donne l'autre version.

## Entrées

```yaml
- id: agadja/embleme
  enonce: L'emblème d'Agadja est une caravelle européenne.
  statut: atteste
  source: GET p. 28
  variante: null
  note: Le Getty rattache l'emblème au fait qu'Agadja est le premier roi en contact avec les Européens. Ce rattachement est une lecture du livre, pas un fait daté : seul l'emblème lui-même est retenu ici.
  verifie_par: null

- id: agadja/devise
  enonce: Sa devise dit que nul ne peut mettre le feu à un grand arbre tombé entier avec ses branches, qu'il faut d'abord le couper.
  statut: atteste
  source: GET p. 28
  variante: null
  note: Traduit de l'anglais du Getty, qui n'en donne pas la forme fon. Le livre y lit l'importance de la force et de l'unité. La forme fon reste à relever dans une source qui la donne, et à faire vérifier par un locuteur.
  verifie_par: null
```

## Ce que GET donne hors de son champ

Ces affirmations sont relevées pour que la prochaine session ne relise pas le livre. **Aucune ne fonde d'entrée** : le Getty est au rang 3, et la doctrine ne lui reconnaît autorité que sur les emblèmes, les devises et les bas-reliefs. Chacune est à confirmer par une source de rang 1 ou 2 avant qu'une carte s'y appuie.

| Ce que le livre dit | Page |
| --- | --- |
| Agadja règne de 1708 à 1732 | 11 et 28 |
| Il est fils de Houégbadja et de Nan Adonon, et frère d'Akaba | 28 |
| Il est le cinquième de la liste des douze rois | 28 |
| Il est appelé « le Grand Guerrier » et son règne est la plus grande expansion de l'histoire du royaume | 11 et 28 |
| L'annexion du royaume xwéda porte les frontières jusqu'à la mer | 28 |
| Il est le premier roi en contact avec les Européens | 11 et 28 |
| Il forme un corps d'élite de femmes guerrières, qui devient une tradition dynastique | 13 et 28 |
| Dans les années 1720, aidé de ce corps, il soumet plusieurs royaumes voisins dont le port de Ouidah | 13 |
| Entre 1724 et 1727, le royaume conquiert Allada et Ouidah et commence à dominer la traite de la région | 11 |
| En 1738, l'empire d'Oyo envahit le royaume et impose un système de tribut | 11 |
| Des bas-reliefs du XVIIIe siècle subsistent dans les parties privées des palais d'Agadja et de Tegbessou | 54 |
| L'aventurier J. A. Skertchly a décrit l'ajalala d'Agadja à la fin du XIXe siècle : murs blanchis percés d'ouvertures carrées, cinq motifs figurant le weke, le cosmos | 54 |

## La cour sous Agadja

Trois entrées de la fiche de Houégbadja disent déjà qui peut parler, et elles valent ici :

- `cour/migan-ancien` — la charge de Migan est antérieure à l'arrivée à Abomey.
- `cour/yovogan-agadja` — **la charge de Yovogan est créée par Agadja**, après la conquête de Savi. C'est donc sous ce règne qu'une voix du port devient possible, et pas avant.
- `cour/mehou-tegbessou` — le Mêhou n'existe qu'à partir de Tegbessou : pas de Mêhou ici.

Les femmes guerrières apparaissent sous ce règne selon GET, mais hors de son champ : aucune voix ne peut encore s'en réclamer.

## Ce qui manque

1. **Les deux rangs qui comptent.** Rien de rang 1 ni de rang 2 n'a été lu pour ce règne. C'est le seul vrai manque : tout le reste en découle.
2. **Les dates.** GET donne 1708-1732. Notre propre document de conception avance 1711-1740, sans source admissible. La divergence est réelle et non tranchée ; elle ne pourra l'être que par une source de rang 1 ou 2. Tant qu'elle tient, le jeu n'affiche aucune date pour ce règne.
3. **La marche vers la mer.** Le temps fort prévu par le cahier des charges s'appuie sur Allada 1724 et Ouidah 1727, que seul GET donne ici, hors de son champ. Les quatre étapes de la carte de campagne ne peuvent pas s'écrire avant qu'une source les porte.
4. **La traite.** Ce règne est celui où elle entre dans le jeu. Les règles de traitement du cahier des charges, section 5, s'appliquent sans exception, et il faudra une source de rang 1 pour chaque affirmation, pas le récit général d'un livre de conservation.
5. **La forme fon de la devise.** GET ne la donne qu'en anglais.
6. **Le xwéda.** Le nom du royaume annexé n'est pas dans `_conventions.md`. À y porter avec ses variantes une fois une source de rang 1 ou 2 lue.
