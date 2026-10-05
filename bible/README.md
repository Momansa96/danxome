# La bible historique

La bible est la seule source de vérité historique du jeu (décision D-07). Le jeu n'affirme rien d'historique qui ne figure pas ici. Les cartes, les versos, le carnet et les fiches de lieux citent une entrée par son identifiant, et la validation échoue si l'identifiant n'existe pas.

## Une fiche par règne

| Fichier | Règne | État |
| --- | --- | --- |
| `houegbadja.md` | Houégbadja | Écrite le 6 octobre, onze entrées, aucune relue |
| `agadja.md` | Agadja | À écrire le mardi 13 octobre |
| `ghezo.md` | Ghézo | À écrire le jeudi 15 octobre |
| `behanzin.md` | Béhanzin | À écrire le lundi 19 octobre |
| `hangbe.md` | Hangbè | À écrire le mercredi 21 octobre |

## La forme d'une entrée

```yaml
- id: ghezo/oyo-1823
  enonce: Ghézo met fin au tribut versé à Oyo en 1823.
  statut: atteste        # atteste | tradition | debattu
  source: référence, page à relever
  variante: null         # l'autre version, quand les sources divergent
  verifie_par: null      # nom et date, tant qu'aucun humain compétent n'a relu
```

## Les règles

1. Une affirmation, une ligne.
2. L'ouvrage de référence tranche. Quand il est muet, une source complémentaire nommée est admise et l'entrée porte la mention « hors référence ». Wikipédia sert à trouver des sources, jamais de source.
3. En cas de divergence, l'entrée retient la version de l'ouvrage de référence et note l'autre dans `variante`.
4. Les dates de règne s'affichent toujours avec « vers ».
5. L'orthographe des noms suit `_conventions.md`, sans exception.
6. Aucune entrée n'est écrite de mémoire : elle part d'une source ouverte sous les yeux.

L'ouvrage de référence proposé est *Palace Sculptures of Abomey: History Told on Walls* (Francesca Piqué et Leslie H. Rainer, Getty). Ce choix reste à confirmer.
