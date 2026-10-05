# Polices

Le jeu utilise deux familles libres (licence SIL OFL), dessinées pour les orthographes africaines :

| Famille | Rôle | Source officielle |
| --- | --- | --- |
| Andika | Interface | https://software.sil.org/andika/ |
| Gentium Book Plus | Récit | https://software.sil.org/gentium/ |

Elles ne sont pas encore installées : en attendant, `app/globals.css` retombe sur les polices du système.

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
