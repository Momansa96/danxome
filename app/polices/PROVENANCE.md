# D'où viennent ces polices, et pourquoi elles ont changé de nom

Les cinq fichiers de ce dossier sont des **versions modifiées** de deux polices de
SIL International, sous licence SIL Open Font License 1.1 (`OFL-andika.txt` et
`OFL-gentium.txt`, conservés ici comme la licence l'exige).

| Fichier | Dérivé de | Rôle dans le jeu |
| --- | --- | --- |
| `danxome-sans-400.woff2` | Andika 7.000 Regular | Interface |
| `danxome-sans-700.woff2` | Andika 7.000 Bold | Interface, gras |
| `danxome-serif-400.woff2` | Gentium Book Plus 7.000 Regular | Récit |
| `danxome-serif-400i.woff2` | Gentium Book Plus 7.000 Italic | Récit, italique |
| `danxome-serif-700.woff2` | Gentium Book Plus 7.000 Bold | Devises |

## Ce qui a été modifié

Les fichiers d'origine pèsent environ 300 Ko chacun, soit 1,7 Mo pour les cinq —
davantage que le budget total de la première page (1,5 Mo, cahier des charges,
section 10). Ils ont donc été réduits aux seuls caractères dont le jeu a besoin :
le français complet, les deux lettres fon ɛ et ɔ, les accents combinants
réellement employés, et la ponctuation française. Il reste 226 glyphes par
fichier et 136 Ko au total.

Les tables de positionnement `mark` et `mkmk` ont été **conservées**. C'est elles
qui posent l'accent sur la lettre : les retirer aurait rouvert exactement le
problème que l'hébergement des polices cherche à éviter (voir `docs/POLICES.md`).

## Pourquoi le nom change

La licence réserve les noms « Andika », « Gentium » et « SIL » : sa clause 3
interdit qu'une version modifiée les porte comme nom présenté à l'utilisateur.
Réduire un fichier **est** une modification. Les familles s'appellent donc
`Danxome Sans` et `Danxome Serif`, à l'intérieur des fichiers comme dans le CSS.

Ce n'est pas une préférence esthétique : c'est la condition pour que l'emploi
soit licite. Garder les noms d'origine supposerait de livrer les fichiers
entiers, ce que le budget interdit.

## Comment refaire cette réduction

Le script et la liste exacte des plages Unicode sont décrits dans
`docs/POLICES.md`. Toute nouvelle version de SIL se retraite de la même façon.
