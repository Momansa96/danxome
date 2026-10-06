# Danxomè — La Jarre percée : cahier des charges

Version 1.4 du 6 octobre 2026. Sortie publique visée : lundi 2 novembre 2026.

## 1. À quoi sert ce document

Ce document est la référence unique du projet pendant le premier mois. Le document de conception dit pourquoi faire ce jeu ; celui-ci dit exactement quoi construire, avec quoi, dans quel ordre, et comment on décide d'un changement. En cas de contradiction entre les deux, le cahier des charges l'emporte.

Trois règles de fonctionnement :

- Ce qui n'est pas écrit ici n'est pas dans la version 1.
- Une décision verrouillée ne change que par la procédure de la section 13.
- Le fichier vit dans le dépôt, à `docs/CAHIER-DES-CHARGES.md`. Toute modification passe par un commit et une ligne dans le journal de la section 15.

### Quatre points à trancher avant mardi soir

- [ ] Le titre (décision D-01), parce qu'il conditionne le nom de domaine.
- [x] L'ouvrage de référence historique proposé en section 4. *Tranché le 6 octobre : pas d'ouvrage unique, des sources hiérarchisées par rang (section 4, journal section 15).*
- [ ] Le nom de domaine, une fois le titre fixé.
- [ ] Ta charge réelle : le planning suppose environ 20 heures par semaine.

## 2. Objectif et périmètre de la version 1

L'objectif tient en une phrase : une personne reçoit le lien sur WhatsApp, joue un règne complet en dix minutes sur son téléphone, repart avec un bas-relief qu'elle a envie de publier et sait quel lieu réel aller voir.

### Ce qui est dans la version 1

- Quatre règnes jouables dans l'ordre : Houégbadja, Agadja, Ghézo, Béhanzin.
- Le règne secret de Hangbè.
- La jarre à cinq niveaux, les cartes à glisser, un temps fort par règne.
- Le verso « Histoire ou légende ? » sur chaque carte, et le carnet.
- Le bas-relief de fin de règne, son export en image et le mur du palais.
- Sept fiches de lieux réels et l'itinéraire exportable.
- Le français et l'anglais.
- Le jeu hors ligne après la première visite, sans compte.

### Lot optionnel

Le dilemme du jour et les statistiques de choix (« 62 % des joueurs ont refusé ») forment le lot O1. Il entre en semaine 3 si le jalon de la semaine 2 est tenu, sinon il sort après le 2 novembre.

### Ce qui vient après le 2 novembre

Un règne supplémentaire par semaine, le chapitre de Ouidah mi-décembre, le mode sur place par géolocalisation, le portugais, la chronique écrite par Claude en fin de règne, le mode classe.

### Trois écarts assumés avec le document de conception

- Un temps fort par règne au lieu de deux ou trois : c'est le poste le plus cher à produire.
- Le mode sur place passe après la version 1.
- Le dilemme du jour devient optionnel.

### Mesures de réussite

| Mesure | Cible |
| --- | --- |
| Joueurs qui terminent le premier règne | 60 % |
| Règnes terminés dont le bas-relief est partagé | 15 % |
| Joueurs situés hors du Bénin | 30 % |
| Clics sur « Ajouter à mon itinéraire » | À mesurer dès la sortie |

## 3. Décisions verrouillées

Les décisions marquées « à confirmer » sont des choix par défaut, posés pour que le document soit complet. Elles deviennent verrouillées dès que tu les valides.

| Réf. | Décision | Statut |
| --- | --- | --- |
| D-01 | Le jeu s'appelle « Danxomè — La Jarre percée » | À confirmer |
| D-02 | Quatre règnes et le règne secret à la sortie | Verrouillé |
| D-03 | Le jeu tutoie le joueur | À confirmer |
| D-04 | Français et anglais à la sortie | Verrouillé |
| D-05 | Aucun compte, aucune donnée personnelle, sauvegarde sur le téléphone | Verrouillé |
| D-06 | Site statique, aucun appel à une IA pendant le jeu | Verrouillé |
| D-07 | Une seule source de vérité historique : la bible du dépôt, adossée à des sources hiérarchisées par rang | Verrouillé ; révisé le 6 octobre, voir section 15 |
| D-08 | La relecture par un historien est recherchée mais ne bloque pas la sortie | Verrouillé |
| D-09 | Hébergement Vercel avec un nom de domaine propre | Verrouillé |
| D-10 | Next.js en export statique, TypeScript strict | Verrouillé |
| D-11 | Aucune photo, aucune image générée : tout est dessiné en SVG | Verrouillé |
| D-12 | Le fon est dit par une vraie personne, jamais par une voix de synthèse | Verrouillé |
| D-13 | La traite est dans le jeu, sans score, sans compteur, sans récompense | Verrouillé |

## 4. Exactitude historique

Le jeu a une seule source de vérité, à deux étages. Aucune étape ne dépend d'un historien pour avancer, et tout est prêt pour qu'un historien relise vite le jour où il arrive.

### Premier étage : la bible du dépôt

La bible est un dossier `bible/` avec une fiche par règne. Le jeu n'affirme rien d'historique qui n'y figure pas. Les cartes, les versos, le carnet et les fiches de lieux citent une entrée de la bible par son identifiant, et la validation échoue si l'identifiant n'existe pas.

Une entrée a toujours la même forme :

```yaml
- id: ghezo/oyo-1823
  enonce: Ghézo met fin au tribut versé à Oyo en 1823.
  statut: atteste        # atteste | tradition | debattu
  source: sigle de la source et page
  variante: null         # l'autre version, obligatoire si le statut est debattu
  note: null             # facultatif : nuance, doute de lecture, renvoi
  verifie_par: null      # nom et date, tant qu'aucun humain compétent n'a relu
```

Le champ `statut` vaut `atteste`, `tradition` ou `debattu`. Le champ `verifie_par` reste vide tant qu'aucun humain compétent n'a relu la ligne.

**Une valeur tient sur une seule ligne.** Le lecteur de `scripts/bible.ts` ne couvre que cette forme et refuse tout le reste au lieu de le deviner : un lecteur permissif ferait passer une entrée mal écrite pour valide, et une carte citerait alors une source qui ne dit pas ce qu'elle prétend. Un commentaire de fin de ligne commence par une espace puis un dièse.

### Second étage : des sources hiérarchisées par rang

Aucun ouvrage unique n'arbitre. Les sources sont classées par rang, et c'est le rang qui tranche quand deux versions s'opposent.

| Rang | Sources | Servent à |
| --- | --- | --- |
| 1 | Travaux d'historiens en accès libre, béninois en priorité | Les entrées `atteste` |
| 2 | Le Hérissé, *L'ancien royaume du Dahomey*, 1911, sur Gallica | Les entrées `tradition` |
| 3 | Piqué et Rainer, *Palace Sculptures of Abomey*, Getty | Les bas-reliefs et les emblèmes |

Chaque fiche liste ses propres sources avec un sigle, signale les biais connus de chacune et marque les pages estimées. Une source de rang 3 fait foi à l'intérieur de ce qu'elle déclare traiter, et là seulement. Le détail de la règle vit dans `bible/README.md` ; cette section en fixe le principe.

**Pourquoi ce changement.** La version précédente faisait trancher un livre unique, proposé en la personne de l'ouvrage du Getty. La fiche de Houégbadja, écrite le 6 octobre, a montré que ce livre ne pouvait pas tenir ce rôle : c'est un ouvrage de conservation, pas une monographie d'histoire, et le règne y tient en un paragraphe. L'arbitrage par un ouvrage unique aurait donc appauvri la fiche au lieu de l'assurer. Le livre reste utile pour ce qu'il traite réellement, les bas-reliefs et les emblèmes, d'où son rang 3.

**Ce que le rang change pour le joueur.** Une source de rang 2 rapporte un récit, pas un fait établi : la chronique du règne de Houégbadja vient des traditions de la famille royale, recueillies par un administrateur colonial en 1911. Classer cette source au rang 2 fait que ces entrées portent le statut `tradition`, et c'est ce statut que le verso montre. Sous l'ancienne règle, les mêmes récits seraient passés pour attestés.

Le PDF de l'ouvrage du Getty n'est pas versionné : il pèse onze mégaoctets et il n'est pas à nous. La bible le cite, elle ne le remplace pas.

### Les neuf règles

1. **Une affirmation, une ligne.** Chaque fait de la bible porte un identifiant, un statut, une source et un champ de vérification.
2. **Sources nommées.** Toute source entre dans la fiche avec un sigle, son rang et ce qu'elle apporte. Une page estimée se marque comme telle. Wikipédia et les sites de voyage servent à trouver des sources, jamais de source.
3. **Divergence.** Quand une source de rang supérieur contredit une source de rang inférieur, sa version va dans `enonce` et l'autre dans `variante`. Quand deux sources de même rang se contredisent, l'entrée passe en `debattu` et garde les deux versions. Un statut `debattu` sans `variante` est refusé à la validation : annoncer un désaccord sans montrer l'autre version ne laisse rien à afficher au carnet du joueur.
4. **Dates.** Les dates de règne s'affichent toujours avec « vers ».
5. **Orthographe.** Une seule table, `bible/_conventions.md`, fixe l'écriture des noms : Danxomè, Houégbadja, Agadja, Ghézo, Glèlè, Béhanzin, Hangbè.
6. **Statut des cartes.** Une carte est `atteste`, `tradition` ou `invente`. Les deux premières exigent une source. La troisième n'en a pas, et le verso le dit au joueur.
7. **Écriture.** Claude n'écrit jamais une carte de mémoire : il part de la fiche. Une seconde passe, qui n'a pas vu l'écriture, confronte chaque verso à son entrée.
8. **Transparence.** Le jeu a une page « Sources et méthode ». Tant qu'aucun historien n'a relu, elle le dit en une phrase. Chaque verso a un lien « Signale une erreur ».
9. **Correction.** Une erreur confirmée est corrigée sous 48 heures et inscrite dans un journal des corrections public.

### Ce que l'historien relira

Il relit la bible, pas le jeu : environ soixante lignes réparties sur cinq fiches, au lieu de cent soixante-quatorze cartes. C'est ce qui rend la relecture réaliste pour un bénévole. La recherche du relecteur commence cette semaine (université d'Abomey-Calavi, guides du musée d'Abomey) et continue après la sortie si besoin.

## 5. Règles du jeu

### La structure

Une dynastie contient des règnes, un règne contient des saisons, et une carte vaut une saison.

| Règne | Saisons | Fin |
| --- | --- | --- |
| Houégbadja | 36 | Selon la jarre |
| Agadja | 36 | Selon la jarre |
| Ghézo | 36 | Selon la jarre |
| Béhanzin | 24, en cinq actes | Toujours la reddition |
| Hangbè | 16 | Toujours l'effacement |

À quinze secondes par carte, un règne de 36 saisons dure neuf minutes.

### La jarre

- Cinq niveaux visibles : Armée, Greniers, Trésor, Cour, Ancêtres. Chacun va de 0 à 100.
- Au premier règne, tous partent de 50.
- Un niveau à 0 ou à 100 met fin au règne.
- Pendant le glissement, un point jaune signale les niveaux que le choix fera bouger, sans dire dans quel sens.

### La Mémoire

Un sixième niveau, invisible, va de 0 à 100. Seules les cartes liées à la traite le modifient. Il ne met jamais fin à un règne. Il choisit la voix de certaines cartes et le texte de l'épilogue de Béhanzin.

### Une carte

- Un conseiller, un texte de 160 caractères au plus, deux choix de 28 caractères au plus.
- Chaque choix touche un à trois niveaux, par pas de 5, 10, 15 ou 20.
- Un choix peut poser une marque, par exemple `tribut_refuse`.
- Une carte peut exiger ou exclure des marques pour apparaître.

### Le tirage

Le paquet d'un règne mêle deux types de cartes. Les cartes d'histoire tombent à des saisons fixes, dans l'ordre des faits. Les cartes de cour sont tirées au hasard, avec un hasard reproductible : la même graine redonne la même partie.

### Les fins

| Fin | Condition | Effet sur le bas-relief |
| --- | --- | --- |
| Règne accompli | Toutes les saisons sont jouées | Composition complète, cinq glyphes |
| Règne brisé | Un niveau tombe à 0 | Le glyphe du niveau manque |
| Règne débordé | Un niveau atteint 100 | Le glyphe du niveau envahit le panneau |

### L'héritage

- Les marques passent au règne suivant.
- Chaque niveau du successeur démarre à mi-chemin entre 50 et la valeur finale du prédécesseur, borné entre 30 et 70.
- Rejouer un règne ne modifie pas les règnes déjà gravés après lui.

### La mécanique propre à chaque règne

| Règne | Mécanique | Règle exacte |
| --- | --- | --- |
| Houégbadja | Fondation | Trois cartes d'institution posent des marques permanentes, lues par tous les règnes suivants |
| Agadja | Campagne | Le temps fort se joue sur une carte en quatre étapes, d'Abomey à la mer |
| Ghézo | Délégation | Le joueur confie un niveau à un conseiller pour six saisons : ce niveau ne bouge plus que de 5 par carte, et la Cour perd 5. Deux délégations au plus en même temps |
| Béhanzin | Asymétrie | L'Armée ne peut que baisser. Le bas-relief montre ce que le joueur a sauvé : trésors, vies, mémoire |
| Hangbè | Effacement | Le bas-relief se compose, puis s'efface. Le mur garde une niche vide |

Le contenu précis des trois institutions de Houégbadja se fixe avec sa fiche de bible, pas avant.

### Les temps forts

Un par règne : la fondation du palais (Houégbadja), la marche vers la mer (Agadja), le conseil (Ghézo), l'incendie du palais (Béhanzin). Hangbè n'en a pas : son temps fort est l'effacement final.

### La traite

- Aucun nombre de captifs à l'écran, aucune animation de gain. Le Trésor monte en silence.
- Refuser affaiblit l'Armée face à des voisins qui acceptent.
- Le son se coupe sur ces cartes.
- Les sacrifices des cérémonies royales suivent la même règle : mentionnés, jamais montrés, jamais transformés en mécanique.

### Le bas-relief et la devise

Le compositeur lit les marques du règne et remplit jusqu'à cinq emplacements : l'emblème au centre, le haut fait, l'adversaire, deux attributs. La devise s'assemble à partir de trois banques de douze segments par règne. Les mêmes choix donnent toujours le même résultat.

### Le code de rejeu

Un règne se résume à sa graine et à la suite de ses choix, un bit par saison. Le tout tient dans un code court, porté par un lien `/{langue}/rejouer?c=…`.

### La sauvegarde

La partie est enregistrée sur le téléphone, sous une clé versionnée `danxome:v1`. Les réglages offrent un bouton « Effacer ma partie ».

### Cibles d'équilibrage

Dix mille parties simulées par règne, avec trois profils de joueur automatique.

| Profil | Part de règnes accomplis visée |
| --- | --- |
| Aléatoire | 20 à 40 % |
| Prudent | 85 à 98 % |
| Guerrier | 30 à 50 % |

Le prudent vise haut, et c'est voulu : il regarde les cinq niveaux à chaque carte et écarte du bord celui qui en est le plus près. Un joueur qui surveille la jarre et réagit doit presque toujours finir son règne ; c'est le joueur distrait, le profil aléatoire, qui perd son trône. La première rédaction visait 60 à 80 %, et les quarante cartes de Houégbadja ont montré que les trois cibles ne tenaient pas ensemble : voir le journal, version 1.4.

Aucune **façon de perdre** ne doit dépasser 35 % des parties, tous profils confondus : ni le règne brisé, ni le règne débordé. Le règne accompli n'est pas plafonné.

La première rédaction disait « aucune fin », et ce mot-là rendait les trois cibles ci-dessus inatteignables. Avec chaque profil pile à son minimum — 20, 60 et 30 % — les règnes accomplis pèsent déjà 36,7 % de l'ensemble. Aucune carte ne fait descendre ce nombre : il ne dépend que des cibles. Le plafond visait le jeu où tout le monde perd de la même façon, pas le règne mené à son terme.

## 6. Écrans

| Réf. | Écran | Rôle | Maquette |
| --- | --- | --- | --- |
| E-01 | Accueil | Lancer la partie, choisir la langue | Oui |
| E-02 | La dynastie | Choisir ou reprendre un règne | Oui |
| E-03 | Le jeu | Lire une carte, glisser, voir la jarre | Oui, trois formats |
| E-04 | Le verso | Distinguer l'attesté, la tradition et l'inventé | Oui |
| E-05 | Le temps fort | Jouer la scène clé du règne | Oui |
| E-06 | La fin de règne | Recevoir le bas-relief, le partager | Oui |
| E-07 | Le mur du palais | Revoir ses règnes | Oui, deux formats |
| E-08 | Le carnet | Relire les versos débloqués, par règne | Visible sur l'écran de jeu desktop |
| E-09 | Le lieu réel | Savoir quoi voir et si c'est ouvert | Oui |
| E-10 | L'itinéraire | Exporter son parcours en image | À dessiner en semaine 3 |
| E-11 | Le dilemme du jour | Une carte par jour, lot O1 | À dessiner si le lot entre |
| E-12 | Sources et méthode | Dire d'où vient l'histoire et qui l'a relue | Page de texte |
| E-13 | Réglages | Langue, son, effacer la partie | Page de texte |

La navigation tient en quatre onglets : Trône, Mur, Carnet, Voyage. Ils disparaissent pendant un règne pour laisser toute la place à la carte.

Les trois premières cartes de Houégbadja servent de tutoriel : la première apprend à glisser, la deuxième montre la jarre, la troisième invite à retourner la carte.

## 7. Maquettes

Ces maquettes fixent la structure, les couleurs et le ton des textes. Trois réserves :

- Les polices sont des substituts : les polices définitives n'étaient pas disponibles au moment du rendu.
- Les glyphes sont des esquisses de principe, à redessiner en semaine 2.
- Le domaine `danxome.example` est fictif.

### Mobile, 390 × 844

![E-01, accueil. La tenture noire porte les emblèmes des quatre règnes autour de la jarre.](maquettes/m1-accueil.jpg)

![E-02, la dynastie. La petite niche vide entre Houégbadja et Agadja est le seul indice du règne secret.](maquettes/m2-dynastie.jpg)

![E-03, le jeu. La jarre en haut, la carte dans une niche du mur, les deux choix sous le pouce.](maquettes/m3-jeu.jpg)

![E-04, le verso. Trois statuts, toujours écrits en toutes lettres en plus de la couleur.](maquettes/m4-verso.jpg)

![E-05, le temps fort d'Agadja. Le jeu passe sur la tenture noire pour la guerre et les cérémonies.](maquettes/m5-temps-fort.jpg)

![E-06, la fin de règne. Le bas-relief, la devise composée, puis le partage.](maquettes/m6-fin-de-regne.jpg)

![E-07, le mur du palais. Une niche reste vide, une autre attend Béhanzin.](maquettes/m7-mur.jpg)

![E-09, le lieu réel. L'état du site est affiché avant tout le reste.](maquettes/m8-lieu.jpg)

### Tablette, 820 × 1180

![E-03 sur tablette. Même structure, carte limitée à 520 px, choix en boutons.](maquettes/t1-jeu-tablette.jpg)

### Desktop, 1440 × 900

![E-03 sur desktop. Trois colonnes : la jarre, la carte, le carnet. Les flèches du clavier remplacent le glissement.](maquettes/d1-jeu-desktop.jpg)

![E-07 sur desktop. Le mur se lit comme une frise, du plus ancien au plus récent.](maquettes/d2-mur-desktop.jpg)

### Règles d'adaptation

| Format | Largeur | Règles |
| --- | --- | --- |
| Mobile | Moins de 640 px | Une colonne. Tout se joue d'un pouce. Largeur minimale supportée : 320 px |
| Tablette | 640 à 1023 px | Même structure. Carte de 520 px au plus. Onglets en haut |
| Desktop | 1024 px et plus | Trois colonnes en jeu. Flèches gauche et droite pour choisir, Espace pour retourner la carte |

Le mobile est la référence : un écran se dessine et se code d'abord à 390 px.

## 8. Charte graphique

### Deux ambiances

Le quotidien se joue sur le mur de terre du palais. La guerre, les cérémonies et l'accueil se jouent sur la tenture noire. Le passage de l'un à l'autre est le seul effet de mise en scène du jeu.

### Palette

| Nom | Code | Rôle |
| --- | --- | --- |
| Latérite | `#9A3F1F` | Le mur, fond principal |
| Ombre | `#6B2912` | Creux des niches, barre d'onglets |
| Argile | `#C57443` | La jarre, les reliefs clairs |
| Kaolin | `#F3E9D7` | Texte sur fond sombre, face des cartes |
| Encre | `#24120A` | Texte sur kaolin et sur argile |
| Noir | `#000000` | La tenture |
| Indigo | `#1E4AA8` | Niveau de la jarre, statut « attesté » |
| Rouge | `#C9281C` | Alerte, statut « inventé », niveau presque vide |
| Jaune | `#F2B418` | Action principale, statut « tradition » |
| Niche | `#7C3116` | Fond creux d'une niche, entre l'ombre et la latérite |
| Puits | `#160802` | Le trou d'un niveau de la jarre, où l'eau monte |

### Contrastes mesurés

Le seuil visé est 4,5 pour le texte courant.

| Texte sur fond | Rapport | Usage |
| --- | --- | --- |
| Encre sur kaolin | 15,0 | Tout texte |
| Kaolin sur noir | 17,4 | Tout texte |
| Noir sur jaune | 11,3 | Bouton principal |
| Kaolin sur ombre | 8,9 | Onglets |
| Kaolin sur latérite | 5,6 | Tout texte |
| Encre sur argile | 5,1 | Libellés de la jarre |
| Kaolin sur rouge | 4,6 | Tout texte, de justesse |
| Kaolin sur niche | 7,6 | Tout texte |
| Jaune sur latérite | 3,6 | Interdit pour le texte courant : formes et gros titres seulement |

Ces rapports ne sont plus écrits à la main : `theme/contraste.test.ts` les mesure à partir des couleurs réellement déclarées dans la feuille de style, et tombe si l'une d'elles change sans que cette table suive.

**La jarre relève d'un second seuil.** C'est l'information principale du jeu, donc un élément graphique porteur d'information au sens des WCAG, qui demandent 3. L'eau indigo dans son puits n'atteint que 2,4 : les deux sont sombres. La surface de l'eau porte donc une ligne de kaolin, lisible à 16,3 contre le puits vide et à 6,7 contre l'eau. Ce n'est pas un ornement — sans elle, le niveau devient illisible pour une partie des joueurs.

### Typographie

Deux familles, toutes deux libres (licence SIL OFL) et dessinées pour les orthographes africaines.

| Famille | Rôle |
| --- | --- |
| Andika | Interface : boutons, onglets, libellés, titres |
| Gentium Book Plus | Récit : paroles des conseillers, versos, devises |

- Les polices sont hébergées avec le site, pas chargées depuis un service tiers.
- Test d'acceptation, mardi 6 octobre : les mots « Danxomɛ̀ » et « Axɔ́sú » s'affichent avec leurs accents bien posés, sur Android et sur iPhone.
- Tailles : 12, 12,5, 13, 14, 15, 16, 19, 21, 26 et 48 px. Le texte d'une carte fait 19 px.
- **Le 11,5 px de la maquette est refusé** : trop petit sur un téléphone, même pour un libellé. Le plus petit pas du jeu est 12 px, et les étiquettes de la jarre l'emploient.
- Les jetons sont nommés par leur valeur, jamais par un rang : un rang se renumérote dès qu'on insère une taille, et tous les appels mentent alors d'un cran.

### Composants

| Composant | Règle |
| --- | --- |
| Niche | Rectangle en creux dans le mur, ombre en haut. Sert aux cartes, au bas-relief, aux cases du mur |
| Jarre | Bandeau d'argile à cinq trous. L'eau indigo monte dans chaque trou, et vire au rouge sous 25 |
| Bouton | Trois variantes : plein jaune (action principale), contour (action secondaire), plein encre (sur kaolin) |
| Statut | Un carré de couleur et toujours le mot : la couleur seule ne porte jamais l'information |
| Zone tactile | 44 px au moins |

### Glyphes

- Aplats de couleur, sans contour ni dégradé, trois couleurs au plus par glyphe.
- Sur la tenture, un pointillé clair imite la couture. Sur le mur, une ombre portée imite le relief.
- Compositions originales : aucun bas-relief existant n'est recopié.
- Soixante glyphes en trois lots de vingt, un par semaine.

### Mouvement et son

Trois animations, pas plus : la carte qui se pose avec un à-coup, l'eau qui monte ou descend, le bas-relief qui se grave pièce par pièce. Le réglage « réduire les animations » du téléphone les coupe.

Le son se limite à des percussions pour les saisons et aux devises dites en fon. Il est coupé par défaut et s'active dans les réglages.

### Accessibilité

Chaque glissement a un bouton équivalent. Le texte suit la taille choisie dans le téléphone. Un lecteur d'écran annonce le conseiller, le texte et les deux choix.

## 9. Contenu

### Volumes

| Règne | Cartes d'histoire | Cartes de cour | Total |
| --- | --- | --- | --- |
| Houégbadja | 10 | 30 | 40 |
| Agadja | 12 | 30 | 42 |
| Ghézo | 14 | 30 | 44 |
| Béhanzin | 20 | 10 | 30 |
| Hangbè | 6 | 12 | 18 |

Soit 174 cartes, en deux langues. S'y ajoutent une soixantaine d'entrées de bible, sept fiches de lieux, les textes de fin et les banques de devises.

### Ton

- Phrases courtes, au présent. Les conseillers parlent, le jeu ne commente pas.
- Aucun anachronisme, aucun exotisme, aucune leçon de morale.
- Une liste fermée d'une quinzaine de mots fon, chacun vérifié par un locuteur et expliqué dans le carnet.

### Le circuit d'une carte

1. La fiche de bible du règne est écrite et sourcée.
2. Claude rédige la carte à partir de la fiche.
3. La validation automatique contrôle le format, les longueurs et la source.
4. Une seconde passe confronte le verso à l'entrée de bible.
5. Tu relis.
6. La simulation vérifie l'équilibre du règne.
7. La carte est gelée. Toute retouche repasse par l'étape 3.

Le français est la langue source. L'anglais est traduit en semaine 3 et relu par un anglophone si possible.

## 10. Architecture technique

### Les briques

| Brique | Choix | Précision |
| --- | --- | --- |
| Application | Next.js, App Router, export statique | Dernière version stable au 6 octobre, figée ensuite |
| Langage | TypeScript strict | Aucun `any` dans le moteur |
| Moteur | Module pur, sans React | Aucun accès à l'horloge ni au hasard du navigateur |
| Contenu | JSON validé par schéma | Un fichier par règne et par langue |
| Graphismes | Composants SVG | Un composant par glyphe |
| Hors ligne | Manifeste et service worker | Cache d'abord, mise à jour en arrière-plan |
| Sauvegarde | Stockage local | Clé versionnée |
| Statistiques, lot O1 | Supabase | Une table de compteurs, écriture par fonction seulement |
| Mesure d'audience | Outil sans cookie ni identifiant | Umami proposé ; limites du plan gratuit à vérifier le 6 octobre |
| Tests | Vitest et Playwright | Moteur, contenu, parcours complet |

### L'arborescence

```text
danxome/
  app/[lang]/        pages par langue
  components/        Niche, Jarre, Carte
  glyphs/            un fichier par glyphe
  engine/            le moteur, sans React
  content/fr/        cartes en français
  content/en/        cartes en anglais
  content/lieux.json fiches de lieux
  bible/             fiches sourcées
  scripts/           valider, simuler
  tests/
  docs/              ce fichier, maquettes
```

### Les types de base

```ts
type Niveau = 'armee' | 'greniers'
  | 'tresor' | 'cour' | 'ancetres';

type Statut = 'atteste'
  | 'tradition' | 'invente';

interface Choix {
  libelle: string;
  effets: Partial<
    Record<Niveau | 'memoire', number>>;
  marque?: string;
}

interface Carte {
  id: string;
  regne: string;
  type: 'histoire' | 'cour';
  saison?: number;
  conseiller: string;
  texte: string;
  requiert?: string[];
  exclut?: string[];
  gauche: Choix;
  droite: Choix;
  verso: {
    statut: Statut;
    texte: string;
    source?: string;
  };
}

interface EtatRegne {
  regne: string;
  graine: number;
  saison: number;
  niveaux: Record<Niveau, number>;
  memoire: number;
  marques: string[];
  choix: ('g' | 'd')[];
}
```

Le moteur expose une fonction pure, `jouer(etat, choix)`, qui rend le nouvel état. C'est ce qui permet la simulation, le code de rejeu et des tests sans interface.

### Les deux langues

Les pages sont générées sous `/fr/` et `/en/`. La racine `/` choisit la langue du navigateur, côté client, puisqu'un export statique n'a pas de serveur pour le faire.

### Le partage

L'image du bas-relief est fabriquée dans le navigateur, puis passée au menu de partage du téléphone. Si le téléphone ne sait pas partager un fichier, le jeu propose de l'enregistrer.

L'aperçu d'un lien dans WhatsApp montre une image fixe par règne, pas le bas-relief du joueur : personnaliser l'aperçu demanderait un serveur, ce que D-06 exclut.

### Budgets de performance

| Mesure | Limite |
| --- | --- |
| JavaScript au premier chargement | 150 Ko compressés |
| Poids total du premier chargement | 1,5 Mo |
| Affichage du contenu principal, téléphone d'entrée de gamme en 3G rapide | Moins de 2,5 s |
| Score Lighthouse mobile, performance et accessibilité | 90 ou plus |

### Tests

- Le moteur est couvert par des tests unitaires, y compris l'héritage et les fins.
- La validation du contenu tourne à chaque commit : format, longueurs, sources, traductions manquantes.
- Un test de bout en bout joue un règne complet sur un écran de 390 px.
- La simulation produit un rapport d'équilibre par règne.

## 11. Déploiement et nom de domaine

### Trois environnements

| Environnement | Déclencheur | Adresse |
| --- | --- | --- |
| Local | Sur ta machine | `localhost` |
| Préversion | Chaque branche poussée | Adresse `vercel.app` générée |
| Production | Fusion dans `main` | Le nom de domaine |

Les testeurs de la semaine 4 reçoivent une adresse de préversion, jamais la production.

Le plan gratuit de Vercel est réservé à un usage non commercial. C'est compatible avec ce projet tant qu'il n'a ni revenu ni partenaire payant ; à revoir sinon.

### Brancher le domaine

1. Fixer le titre (D-01), puis choisir un nom court, sans accent, facile à dicter. Vérifier la disponibilité chez le registrar, en `.com` et en `.bj`.
2. Acheter le domaine, activer le renouvellement automatique.
3. Dans Vercel, ouvrir le projet, puis Settings, puis Domains, puis Add Domain. Ajouter le domaine nu et sa version `www`.
4. Chez le registrar, créer les deux enregistrements que Vercel affiche : un A pour le domaine nu, un CNAME pour `www`. La valeur du CNAME est propre au projet : la copier depuis l'écran, pas depuis un autre projet.
5. Supprimer tout enregistrement A, AAAA ou CNAME en conflit sur ces deux noms. Ne pas toucher aux serveurs de noms ni aux enregistrements de messagerie.
6. Choisir l'adresse principale et rediriger l'autre. Proposition : le domaine nu, plus court dans un message. Vercel recommande plutôt `www` ; à cette échelle, les deux marchent.
7. Attendre que Vercel affiche le domaine comme valide. Le certificat HTTPS est émis automatiquement.
8. Mettre à jour l'adresse dans le manifeste, les balises de partage, l'outil de mesure et, si le lot O1 entre, les origines autorisées de Supabase.

Source : [documentation Vercel sur les domaines](https://vercel.com/docs/domains/working-with-domains/add-a-domain), consultée le 5 octobre 2026.

### Liste de mise en production

- [ ] Le domaine répond en HTTPS, avec et sans `www`.
- [ ] `/`, `/fr/` et `/en/` s'ouvrent, hors ligne aussi après une première visite.
- [ ] Un règne complet se joue sur un Android d'entrée de gamme et sur un iPhone.
- [ ] Le partage produit une image correcte dans WhatsApp.
- [ ] L'aperçu du lien s'affiche dans WhatsApp, Facebook et LinkedIn.
- [ ] La page « Sources et méthode » est à jour, relecture comprise.
- [ ] Les quatre mesures de réussite remontent dans l'outil.
- [ ] Le lien « Signale une erreur » arrive bien dans ta boîte.

## 12. Chronologie de développement

Le planning suppose deux heures les soirs de semaine et cinq heures par jour le week-end. Chaque semaine se termine par un jalon avec un critère vérifiable : la semaine n'est finie que si le critère est rempli sur un vrai téléphone.

Le journal de fabrication paraît le mardi, le jeudi et le dimanche.

### Semaine 1, du 5 au 11 octobre : le socle

| Jour | Travail |
| --- | --- |
| Lun. 5 | Conception et cahier des charges. Trancher les quatre points de la section 1 |
| Mar. 6 | Dépôt, Next.js, TypeScript strict, contrôle automatique à chaque commit. Premier déploiement, domaine branché. Test des polices |
| Mer. 7 | Moteur : types, hasard reproductible, fonction `jouer`, fins, tests |
| Jeu. 8 | ~~Chronologie et fiche de Houégbadja~~ — faits le 6 octobre. Schéma et validateur du contenu, faits le 5 |
| Ven. 9 | Écran de jeu brut, branché sur le moteur : carte, glissement, jarre |
| Sam. 10 | Quarante cartes de Houégbadja. Simulateur. Vingt premiers glyphes |
| Dim. 11 | Tutoriel, sauvegarde locale. Revue de la semaine |

**Jalon 1.** Houégbadja se joue du début à la fin sur ton téléphone, sans habillage, et la partie survit à la fermeture du navigateur.

### Semaine 2, du 12 au 18 octobre : le jeu prend forme

| Jour | Travail |
| --- | --- |
| Lun. 12 | Couleurs, polices et composants de la charte. Habillage de l'écran de jeu |
| Mar. 13 | Fiche de bible et cartes d'Agadja |
| Mer. 14 | Temps fort « la marche vers la mer » |
| Jeu. 15 | Fiche de bible et cartes de Ghézo. Mécanique de délégation |
| Ven. 16 | Compositeur de bas-relief et de devise. Écran de fin de règne |
| Sam. 17 | Export en image et partage. Mur du palais. Verso et carnet. Vingt glyphes de plus |
| Dim. 18 | Héritage entre règnes. Simulation des trois règnes. Revue |

**Jalon 2.** Trois règnes s'enchaînent, et un bas-relief part dans WhatsApp depuis un téléphone. Si ce jalon est tenu, le lot O1 entre en semaine 3.

### Semaine 3, du 19 au 25 octobre : le jeu complet

| Jour | Travail |
| --- | --- |
| Lun. 19 | Fiche de bible et cartes de Béhanzin, actes 1 à 3 |
| Mar. 20 | Actes 4 et 5, mécanique d'asymétrie, épilogue de 2021 |
| Mer. 21 | Hangbè et l'effacement. Niche vide sur le mur |
| Jeu. 22 | Pages par langue, traduction anglaise |
| Ven. 23 | Fiches de lieux, état des sites, itinéraire exportable |
| Sam. 24 | Accueil, dynastie, réglages. Formats tablette et desktop. Hors ligne. Son. Derniers glyphes |
| Dim. 25 | Page « Sources et méthode ». Envoi aux vingt testeurs et au relecteur. Gel des fonctionnalités |

**Jalon 3.** Le jeu complet tourne sur une adresse de préversion, dans les deux langues, et vingt personnes ont reçu le lien.

### Semaine 4, du 26 octobre au 1er novembre : la finition

| Jour | Travail |
| --- | --- |
| Lun. 26 | Tri des retours des testeurs |
| Mar. 27 | Corrections de jeu et d'équilibre |
| Mer. 28 | Corrections historiques. Seconde passe de contre-vérification sur toutes les cartes attestées |
| Jeu. 29 | Performance, téléphones modestes, accessibilité |
| Ven. 30 | Mesure d'audience, images d'aperçu des liens, lien « Signale une erreur » |
| Sam. 31 | Gel du contenu. Liste de mise en production, point par point |
| Dim. 1er | Marge. Rien de prévu |

**Jalon 4.** La liste de mise en production est cochée en entier. Lancement lundi 2 novembre.

### Dates de gel

| Date | Ce qui se fige |
| --- | --- |
| Dimanche 25 octobre | Les fonctionnalités : plus rien de nouveau, seulement des corrections |
| Samedi 31 octobre | Le contenu : plus aucune carte modifiée, sauf erreur historique |

## 13. Gérer les nouvelles idées sans dévier

Les idées et les opportunités arriveront. Elles ne sont pas le problème ; les ajouter en cours de route sans rien retirer en est un.

1. **Noter.** Toute idée entre d'abord dans `docs/IDEES.md`, sur une ligne, avec sa date. Elle ne se code pas le jour même.
2. **Trier le dimanche.** Chaque idée reçoit une de trois réponses : après la version 1, échange, ou non.
3. **Après la version 1** est la réponse par défaut.
4. **Échange.** Une idée entre dans la version 1 seulement si quelque chose de coût équivalent en sort. L'échange s'écrit dans le journal de la section 15.
5. **Quatre conditions pour un échange.** L'idée sert la phrase d'objectif de la section 2. Elle coûte un jour au plus. Elle ne contredit aucune décision verrouillée. Elle ne décale aucun jalon.
6. **Opportunité extérieure.** Un média, un partenaire ou un historien reçoit toujours une réponse. Le périmètre, lui, ne bouge que par échange.

### Ordre de coupe en cas de retard

Dans cet ordre : le lot O1, le son, Hangbè, puis l'anglais reporté de deux semaines.

Trois choses ne se coupent jamais : la contre-vérification des cartes attestées, les tests sur téléphone d'entrée de gamme, les règles de traitement de la traite.

## 14. Définition de « terminé »

| Objet | Terminé quand |
| --- | --- |
| Une fonctionnalité | Elle marche à 390 px sur un vrai téléphone, elle a son test, elle respecte les budgets, elle est traduite |
| Une carte | Elle passe la validation, son verso est confronté à la bible, tu l'as relue |
| Un règne | Ses cartes sont terminées, la simulation est dans les cibles, il se joue d'un bout à l'autre sans blocage |
| Une semaine | Le critère du jalon est rempli sur un vrai téléphone |

Appareils de référence : un Android d'entrée de gamme avec Chrome, un iPhone avec Safari, et Chrome sur ordinateur.

## 15. Journal des changements

| Version | Date | Changement |
| --- | --- | --- |
| 1.0 | 5 octobre 2026 | Création |
| 1.4 | 6 octobre 2026 | La cible du profil prudent passe de 60-80 % à 85-98 %. Les trois cibles ne tenaient pas ensemble : en balayant la dureté du paquet de Houégbadja d'un bout à l'autre, le prudent n'entre dans 60-80 % qu'une fois le joueur aléatoire tombé à 1 %, très loin de ses 20 % planchers. Un prudent qui n'intervient qu'en danger, seuil 20/80, survit encore à 96 % : l'écart entre un joueur qui réagit et un joueur aveugle, sur cinq niveaux et trente-six saisons, est plus grand que ce que la première rédaction supposait. Mesuré sur cinq graines, jamais déduit. Aucun périmètre ni jalon déplacé. |
| 1.3 | 6 octobre 2026 | Le plafond de 35 % par fin ne vise plus que les deux façons de perdre. Écrit « aucune fin », il contredisait les trois cibles par profil de la même section : au minimum de chaque cible, les règnes accomplis pèsent 36,7 %, donc aucun paquet de cartes n'aurait jamais pu passer le contrôle d'équilibre. Découvert en préparant les cartes de Houégbadja, avant d'en écrire une seule. Un test du simulateur vérifie désormais que le cas le plus favorable passe, pour qu'un jeu de règles impossible ne se redécouvre pas trois semaines plus tard. Aucun périmètre ni jalon déplacé. |
| 1.2 | 6 octobre 2026 | Charte élargie pour recevoir la maquette : deux couleurs nommées (niche, puits), échelle de tailles portée à dix valeurs, 11,5 px refusé. Les contrastes sont désormais mesurés par un test qui lit la feuille de style, et non recopiés. La mesure a révélé que l'eau de la jarre n'atteignait pas le seuil graphique des WCAG contre son puits : une ligne de surface corrige le défaut. Aucun périmètre ni jalon déplacé. |
| 1.1 | 6 octobre 2026 | D-07 révisée : l'arbitrage par un ouvrage de référence unique laisse place à des sources hiérarchisées par rang. Motif en section 4. Règles 2 et 3 réécrites, exemple d'entrée corrigé (valeur sur une seule ligne, champ `note`). Déclenché par l'écriture de la fiche de Houégbadja, qui a montré que l'ouvrage proposé ne pouvait pas tenir le rôle d'arbitre. Aucun périmètre ni jalon déplacé. |
