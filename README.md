# Danxomè — La Jarre percée

Jeu narratif mobile sur le royaume du Danxomè : on incarne le trône de 1625 à 1900, règne après règne. Site statique, sans compte, jouable hors ligne.

Le document de référence du projet est [`docs/CAHIER-DES-CHARGES.md`](docs/CAHIER-DES-CHARGES.md).

## Première installation

Les versions sont prises à la date de l'installation, puis figées par `package-lock.json`.

```bash
npm install next@latest react@latest react-dom@latest
npm install -D typescript @types/node @types/react @types/react-dom eslint@9 eslint-config-next@latest vitest
npm run verifier
```

## Commandes

| Commande | Effet |
| --- | --- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Lance le site en local |
| `npm run lint` | Contrôle le style du code |
| `npm run typecheck` | Contrôle les types |
| `npm run test` | Lance les tests |
| `npm run build` | Produit le site statique dans `out/` |
| `npm run verifier` | Enchaîne les quatre contrôles, comme à chaque commit poussé |

Le contrôle des types passe après le build, parce que c'est le build qui génère `next-env.d.ts`.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `app/` | Les pages, par langue (`/fr/`, `/en/`) |
| `components/` | Les composants d'interface |
| `glyphs/` | Un composant SVG par glyphe |
| `engine/` | Le moteur du jeu, pur, sans React |
| `storage/` | La partie rangée sur l'appareil, sous une clé versionnée |
| `i18n/` | Les textes d'interface |
| `content/` | Les cartes et les lieux |
| `bible/` | Les fiches historiques sourcées |
| `scripts/` | Validation du contenu, simulation |
| `types/` | Déclarations TypeScript d'appoint |
| `docs/` | Cahier des charges, maquettes, polices, idées en attente |

## Deux règles à ne pas perdre de vue

- Le moteur n'utilise ni `Math.random` ni l'horloge : la même graine redonne la même partie.
- Le jeu n'affirme rien d'historique qui ne figure pas dans `bible/`.
