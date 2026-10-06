# Polices

Le jeu utilise deux familles libres (licence SIL OFL), dessinées pour les orthographes africaines :

| Famille dans le jeu | Dérivée de | Rôle | Source officielle |
| --- | --- | --- | --- |
| `Danxome Sans` | Andika 7.000 | Interface | https://software.sil.org/andika/ |
| `Danxome Serif` | Gentium Book Plus 7.000 | Récit | https://software.sil.org/gentium/ |

**Installées le 6 octobre**, dans `app/polices/`, déclarées avec `next/font/local` et servies avec le site. Elles portent les noms `Danxome Sans` et `Danxome Serif` : la raison est à la fin de ce document, et le détail dans `app/polices/PROVENANCE.md`.

## Le test d'acceptation

Ouvrir `/fr/polices/` sur un Android et sur un iPhone. Les mots « Danxomɛ̀ » et « Axɔ́sú » doivent porter leurs accents bien posés sur la lettre, dans les deux familles.

## Le piège à éviter

Les services comme Google Fonts découpent une police en plusieurs fichiers par plages de caractères. En fon, la lettre ɛ ou ɔ et son accent combinant (U+0300, U+0301) peuvent alors arriver de deux fichiers différents. Or le placement d'un accent sur sa lettre est décrit à l'intérieur d'un fichier de police : s'ils viennent de deux fichiers, l'accent risque d'être mal posé.

C'est un risque à tester, pas une certitude. La parade est simple :

1. Télécharger les fichiers complets depuis le site de SIL.
2. Les ranger dans `app/polices/` et les déclarer avec `next/font/local`.
3. Si le poids dépasse le budget, réduire soi-même chaque fichier en gardant ensemble le latin, les lettres ɛ et ɔ et les accents combinants.

## Budget

Le premier chargement du jeu ne doit pas dépasser 1,5 Mo au total. Les polices en sont la plus grosse part : viser 250 Ko pour l'ensemble des fichiers.

## Ce qui a été fait le 6 octobre

Les fichiers de SIL pèsent environ 300 Ko chacun, soit **1,7 Mo pour les cinq graisses
nécessaires** — davantage que le budget de la page entière. Le point 3 de la parade
ci-dessus s'applique donc : ils ont été réduits.

| | Avant | Après |
| --- | --- | --- |
| Poids des cinq fichiers | 1,7 Mo | **131 Ko servis** |
| Glyphes par fichier | ~3 000 | 226 |

Ce qui a été gardé : le français complet, les deux lettres fon ɛ et ɔ, les accents
combinants réellement employés, la ponctuation française. Et surtout les tables de
positionnement `mark` et `mkmk`, qui posent l'accent sur la lettre — les retirer aurait
rouvert le piège que tout ce document cherche à éviter.

### Le nom a dû changer, et ce n'est pas un choix

La licence SIL réserve les noms « Andika », « Gentium » et « SIL ». Sa clause 3 interdit
qu'une **version modifiée** les porte comme nom présenté à l'utilisateur. Réduire un
fichier est une modification. Les familles s'appellent donc `Danxome Sans` et
`Danxome Serif`, dans les fichiers comme dans le CSS, et les deux licences sont
conservées dans `app/polices/`.

Garder les noms d'origine supposerait de livrer les fichiers entiers, ce que le budget
interdit. Les deux contraintes se tiennent : on ne peut pas satisfaire l'une sans l'autre.

### Refaire la réduction

Les plages Unicode exactes et les tables conservées sont décrites dans
`app/polices/PROVENANCE.md`. L'outil est `pyftsubset` de fontTools, installé hors du
projet : ce n'est pas une dépendance du dépôt, et aucune version réduite ne se régénère
au build.

### Où en est le test d'acceptation

Passé le 6 octobre dans un navigateur de bureau à 390 px : « Danxomɛ̀ » et « Axɔ́sú »
s'affichent avec leurs accents posés sur la lettre, dans les deux familles. **Reste à
vérifier sur un vrai Android et un vrai iPhone**, qui est la seule vérification qui
compte vraiment.
