# Danxomè — La Jarre percée

Jeu narratif mobile sur le royaume du Danxomè. Site statique Next.js, sans compte.
La référence du projet est @docs/CAHIER-DES-CHARGES.md : la lire avant toute tâche.

## Règles à ne jamais enfreindre
- Rien hors du cahier des charges n'entre dans la version 1. Une idée nouvelle va dans docs/IDEES.md.
- Le moteur (engine/) est pur : ni React, ni Math.random, ni horloge. Le hasard passe par engine/hasard.ts.
- Le jeu n'affirme rien d'historique qui ne figure pas dans bible/. Aucune carte écrite de mémoire.
- L'orthographe des noms suit bible/_conventions.md.
- Export statique : pas de route serveur, pas de middleware, aucun appel à une IA en jeu.
- Mobile d'abord : tout écran se code à 390 px avant le reste.
- Textes d'interface dans i18n/ (fr et en), jamais en dur dans un composant.

## Commandes
- npm run verifier : lint, tests, build, puis types. À lancer avant chaque commit.
- npm run dev : site en local.

## État au 5 octobre 2026
- Socle posé, dépendances pas encore installées, build jamais lancé : voir README, « Première installation ».
- docs/controle-automatique.yml est à déplacer vers .github/workflows/ci.yml.
- Polices pas encore installées : voir docs/POLICES.md.
- Prochaine étape du planning : moteur (fonction jouer, fins, tests), section 12 du cahier.

## Façon de travailler
- Répondre en français, tutoyer.
- Ne pas commiter ni pousser sans demande explicite.
