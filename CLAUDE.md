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
- Dépôt git initialisé sur main, premier commit du socle. Aucun remote configuré.
- Contrôle automatique en place dans .github/workflows/ci.yml. Il échouera au premier push
  tant que package-lock.json n'existe pas : npm ci et le cache npm l'exigent.
- Polices pas encore installées : voir docs/POLICES.md.
- Prochaine étape du planning : moteur (fonction jouer, fins, tests), section 12 du cahier.

## Git
- Pas de ticket, pas d'épique. Le travail part directement d'une branche dédiée.
- Branches : fix/ feat/ chore/ docs/ suivi du sujet en français, explicite — fix/accents-des-polices.
- main est la branche de production. La branche de travail est supprimée après son merge.
- Le contrôle automatique tourne sur main et sur les pull requests : c'est là que le code est testé.
- Les conventions de code héritées d'un autre poste s'appliquent, pour la seule raison qui les
  justifie : la qualité du code (DRY, SOLID, commit qui dit le pourquoi, revue avant merge).
  Leur suivi de tâches et leurs canaux de diffusion, non.

## Façon de travailler
- Répondre en français, tutoyer.
- Ne pas commiter ni pousser sans demande explicite.
- Projet personnel : rien d'ici ne part vers un compte, un dépôt ou un canal professionnel.
  L'identité git du dépôt (sid, compte GitHub Momansa96) est la bonne, ne pas la « corriger ».
