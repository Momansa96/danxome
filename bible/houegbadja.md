# Houégbadja — fiche de bible

État : première version, 6 octobre 2026. Aucune ligne n'a encore été relue par un historien (`verifie_par: null` partout).

Houégbadja règne dans la seconde moitié du XVIIe siècle. Les sources lues ici le tiennent pour le vrai fondateur du royaume. Presque tout ce qu'on sait de lui vient de la tradition orale de la famille royale, notée par écrit deux siècles plus tard : la fiche compte donc beaucoup d'entrées « tradition » et peu d'entrées « attesté ».

## Sources de cette fiche

| Sigle | Source | Rang | Ce qu'elle apporte |
| --- | --- | --- | --- |
| HOU | Didier Marcel Houenoude, *Les Palais royaux d'Agbomè et de Xogbonu. Histoire et analyse architecturale*, Edilivre, exemplaire diffusé par l'Université d'Abomey-Calavi | 1 | Dates, nom de règne, lecture critique des récits de fondation |
| VID | Arthur Vido, « Le prince Fruku (Don Jeronimo)… », *Uirtus*, vol. 2, n° 1, avril 2022, p. 105-119 | 1 | Dates du règne ; l'article porte sur le XVIIIe siècle |
| LH | Auguste Le Hérissé, *L'ancien royaume du Dahomey*, Larose, 1911, texte Gallica | 2 | Le récit du règne, épisode par épisode |
| GET | Piqué et Rainer, *Palace Sculptures of Abomey*, Getty, chap. « Warrior Kings », p. 27 | 3 | Les emblèmes, la devise, l'ordre des rois et la filiation donnée par la liste |

### Trois précautions de lecture

- **Qui parle dans Le Hérissé.** Le chapitre d'histoire traduit les récits d'Agbidinoukoun, frère de Béhanzin (LH p. 273-274). C'est la version de la famille royale, recueillie par un administrateur colonial. Le Hérissé signale lui-même que la famille arrange certains points à son avantage (LH p. 274-279, note sur le mot « confier »).
- **Les pages de Le Hérissé.** Le texte Gallica ne marque pas les pages. Pour les règnes de Dakodonou et de Houégbadja (p. 279-291), elles sont reconstituées à partir des notes de bas de page, de la table des matières et d'un renvoi interne. Ailleurs, elles sont estimées et marquées « env. ». Toutes restent à confirmer sur la vue image de Gallica.
- **Les noms douteux.** Le texte Gallica vient d'une reconnaissance automatique. Les noms marqués d'un `?` dans les notes sont à relire sur l'image.

### Les statuts

- `atteste` : un travail d'historien (rang 1) l'affirme comme un fait, ou Le Hérissé le constate lui-même sur place en 1911. Une source de rang 3 vaut `atteste` **à l'intérieur de ce qu'elle déclare traiter**, et là seulement : pour GET, les emblèmes, les devises et les bas-reliefs. Hors de ce champ, sa version se note en `variante` sans déloger une source de rang supérieur.
- `tradition` : rapporté comme récit, sans autre preuve.
- `debattu` : les sources lues se contredisent. Le champ `variante` donne l'autre version.

## Entrées

### Identité et dates

```yaml
- id: houegbadja/nom-de-prince
  enonce: Avant de régner, Houégbadja porte le nom d'Aho.
  statut: atteste
  source: HOU p. 28-29 ; LH p. 13 env. et p. 283
  variante: null
  verifie_par: null

- id: houegbadja/nom-de-regne
  enonce: Son nom de règne vient de la sentence « Hué gb'aja, ma i aja », le poisson qui s'est échappé de la nasse n'y rentre plus.
  statut: atteste
  source: HOU p. 29 ; LH p. 13-14 env.
  variante: null
  note: La graphie fon est celle de Houenoude. À faire vérifier par un locuteur. GET p. 27 donne la même devise en anglais, « The fish who has escaped the net won't go back in it », et y lit la sagesse du roi qui refuse de tomber dans les pièges de ses ennemis.
  verifie_par: null

- id: houegbadja/sens-du-nom
  enonce: Le nom répond à un chef voisin, Agbokanzô, qui avait comparé les nouveaux venus à des poissons sortis de la rivière. Houégbadja l'attaque ensuite et le tue.
  statut: debattu
  source: LH p. 13-14 env.
  variante: Pour Houenoude, la sentence fait allusion aux embûches qu'on lui a tendues et à son refus de vivre auprès de Dakodonou à Houawé (HOU p. 29).
  note: Houenoude y voit aussi la volonté de contrôler les points d'eau. C'est sa lecture, pas un fait.
  verifie_par: null

- id: houegbadja/dates
  enonce: Houégbadja règne dans la seconde moitié du XVIIe siècle, vers 1645-1685.
  statut: debattu
  source: HOU p. 22-23 ; VID p. 108
  variante: Le Hérissé donne 1650-1680 (LH p. 284, note 2).
  note: Le jeu affiche « vers 1645-1685 », dates des deux sources de rang 1.
  verifie_par: null

- id: houegbadja/rang
  enonce: Houégbadja est compté comme le deuxième roi du Danxomè.
  statut: debattu
  source: HOU p. 16, note 9 ; LH p. 13 env.
  variante: Les listes qui commencent par Gangnihessou en font le troisième (GET, liste des rois).
  note: Le Hérissé compte Dakodonou comme premier roi et ne compte pas Gangnihessou.
  verifie_par: null

- id: houegbadja/filiation
  enonce: Houégbadja est le fils de Dakodonou, qui le désigne comme successeur.
  statut: debattu
  source: LH p. 283
  variante: La liste des rois du Getty le dit fils de Gangnihessou et neveu de Dako (GET p. 27), ce qui suppose l'ordre où Gangnihessou règne le premier.
  note: Le Hérissé reste dans enonce, son rang étant supérieur à celui de GET. La filiation sort du champ que GET déclare traiter, les emblèmes et les bas-reliefs : sa version est notée, pas retenue. Cette entrée répondait au point 2 de « Ce qui manque », désormais levé.
  verifie_par: null

- id: houegbadja/fondateur
  enonce: Houégbadja est tenu pour le véritable fondateur du royaume.
  statut: atteste
  source: HOU p. 16, note 9, et p. 34 ; LH p. 289
  variante: null
  note: Selon le chroniqueur de Le Hérissé, son père avait conquis sans unifier ; lui « fait le pays ».
  verifie_par: null

- id: houegbadja/armoiries
  enonce: Ses armoiries montrent un poisson et un manche de houe.
  statut: atteste
  source: LH p. 14 env. et planche I
  variante: null
  note: Constat de Le Hérissé en 1911. La nasse figure dans la devise, pas dans les armoiries qu'il décrit. Recoupement fait avec GET, qui compte la nasse parmi les emblèmes : voir houegbadja/emblemes.
  verifie_par: null

- id: houegbadja/emblemes
  enonce: Les emblèmes de Houégbadja sont un poisson, une nasse et une houe de guerre.
  statut: atteste
  source: GET p. 27
  variante: null
  note: Relevé dans le champ que GET déclare traiter. L'appliqué reproduit en regard montre le poisson et la nasse. Le Hérissé ne décrivait que le poisson et le manche de houe, et plaçait la nasse dans la seule devise : les deux sources s'accordent une fois la nasse rendue aux emblèmes.
  verifie_par: null
```

### Ce dont il hérite

```yaml
- id: houegbadja/guedevi
  enonce: À leur arrivée sur le plateau d'Abomey, au XVIIe siècle, les nouveaux venus reconnaissent d'abord le droit des Guédévi sur la terre. Les relations deviennent ensuite hostiles, avec pour enjeu le contrôle des sources d'eau.
  statut: atteste
  source: HOU p. 16
  variante: null
  verifie_par: null

- id: houegbadja/houawe
  enonce: Venus d'Allada, les Alladahonou s'installent d'abord à Houawé, près de l'actuelle Bohicon.
  statut: tradition
  source: LH p. 274-279 ; HOU p. 46
  variante: null
  verifie_par: null

- id: houegbadja/dakodonou-gangnihessou
  enonce: Dakodonou garde la royauté pour lui seul pendant que son frère Gangnihessou est à Allada.
  statut: tradition
  source: LH p. 281-282 ; HOU p. 34
  variante: Pour Le Hérissé, Gangnihessou est allé chercher des objets de culte et se soumet docilement. Pour Houenoude, il est parti se faire sacrer et Dakodonou « usurpe » le trône.
  verifie_par: null

- id: houegbadja/kpahe
  enonce: Akpahè, chef suprême des Guédévi et maître du sol, est vaincu et tué par les Alladahonou.
  statut: debattu
  source: LH p. 281
  variante: Le Hérissé place sa mort sous Dakodonou. Houenoude l'attribue à Aho, le futur Houégbadja (HOU p. 31).
  verifie_par: null

- id: houegbadja/agrigome
  enonce: Dakodonou tue le chef Agri et bâtit sur sa tombe la résidence de son fils Aho. Elle s'appelle Agrigomè, « dans le carquois d'Agri ».
  statut: tradition
  source: LH p. 284
  variante: null
  note: Le Hérissé prévient que cette anecdote est souvent confondue avec celle de Dan (LH p. 288, note 2).
  verifie_par: null

- id: houegbadja/tombeau
  enonce: Agrigomè, partie du palais d'Abomey, renferme le tombeau de Houégbadja.
  statut: atteste
  source: LH p. 284, note 1, et p. 288, note 2
  variante: null
  note: Constat de 1911. À recouper avec une source récente sur le site avant d'en faire une fiche de lieu.
  verifie_par: null
```

### Les conquêtes

```yaml
- id: houegbadja/peages
  enonce: Autour d'Agrigomè vivent de nombreux petits rois indépendants. Chacun exige un droit de passage sur son territoire.
  statut: tradition
  source: LH p. 285
  variante: null
  verifie_par: null

- id: houegbadja/agbome-hosou
  enonce: Sa première victime est Agbomè-hosou, un petit roi voisin, mis à mort pour avoir voulu percevoir un péage sur un terrain qu'il lui avait vendu.
  statut: tradition
  source: LH p. 284
  variante: null
  verifie_par: null

- id: houegbadja/source-dido
  enonce: Houégbadja tue Di, qui faisait payer l'eau de sa source, et déclare l'eau gratuite. « Ne me payez rien, mais si quelqu'un vous demande de l'eau, ne lui en refusez jamais. »
  statut: tradition
  source: LH p. 285
  variante: Houenoude nomme le vendeur d'eau et de bois Zanhunu et dit qu'Aho le fait décapiter (HOU p. 31).
  note: Il confie la source à un certain Djagba. En 1911, un descendant de Djagba l'entretenait encore.
  verifie_par: null

- id: houegbadja/lansou
  enonce: Un certain Lansou retient deux femmes du roi près de la source Amôdi. Houégbadja joue sur son nom, qui veut dire « animal », puis l'attaque à l'aube et le tue.
  statut: tradition
  source: LH p. 285-286
  variante: null
  verifie_par: null

- id: houegbadja/roi-epargne
  enonce: Un seul roi voisin est épargné. Il vend à Houégbadja son culte de la pluie et se retire en disant qu'il « prend congé » de lui. Le roi en fait son ami.
  statut: tradition
  source: LH p. 286
  variante: null
  note: Nom du personnage douteux dans le texte Gallica, Attahè ou Adahè ?
  verifie_par: null

- id: houegbadja/baghidi
  enonce: Houégbadja force Baghidi, roi des Djinou et premier allié des Alladahonou, à quitter le pays après une querelle de jeu. Baghidi se réfugie dans les monts de Savalou.
  statut: tradition
  source: LH p. 280, note 1
  variante: null
  note: Le Hérissé parle d'« ingratitude » envers les amis de la première heure.
  verifie_par: null

- id: houegbadja/dala
  enonce: Les rois guédévi appellent à l'aide Dala, roi adja de Tokplè, sur le Mono. Houégbadja envoie son fils Akaba négocier pour gagner du temps. Dala tombe malade, son armée se retire et tombe dans une embuscade.
  statut: tradition
  source: LH p. 287
  variante: null
  note: Houégbadja évite la bataille rangée et préfère les surprises (LH p. 287).
  verifie_par: null

- id: houegbadja/tambour-daoula
  enonce: Un tambourinaire adja prévient les Alladahonou de la retraite de Dala par un signal convenu. Houégbadja lui donne des femmes et une terre, et fait jouer ce rythme par ses propres tambourinaires. On l'appelle Daoula.
  statut: tradition
  source: LH p. 287-288
  variante: null
  note: Le rythme se jouait encore en 1911, des deux mains à la fois.
  verifie_par: null
```

### Dan et le nom du royaume

```yaml
- id: houegbadja/dan
  enonce: Pour loger son fils Akaba, Houégbadja obtient une parcelle d'un petit roi nommé Dan et la trouve trop petite. Dan lui demande s'il veut s'établir jusque sur son ventre. Houégbadja le tue et bâtit sur sa tombe une case qu'il appelle Danhomè, « ventre de Dan ».
  statut: tradition
  source: LH p. 288 ; HOU p. 31 et note 26
  variante: null
  note: Houenoude range ce récit parmi les mythes de fondation. Voir « Ce qui manque », point 3.
  verifie_par: null

- id: houegbadja/demlakpo
  enonce: Le meurtre de Dan soulève son voisin Demlakpo. Houégbadja le tue et poursuit ses partisans jusqu'à la rivière Hounto.
  statut: tradition
  source: LH p. 289
  variante: null
  verifie_par: null

- id: houegbadja/jumeaux
  enonce: Houégbadja désigne comme héritiers ses jumeaux, son fils Akaba et sa fille Hangbè. Il fait bâtir pour elle le palais d'Alada-vikpè, à Zasa.
  statut: tradition
  source: LH p. 288
  variante: null
  note: Le Hérissé écrit « Ahangbè ». Houenoude parle des « souverains jumeaux » Akaba et Hangbè (HOU p. 88). Entrée à reprendre dans la fiche de Hangbè.
  verifie_par: null
```

### Les règles qu'il pose

```yaml
- id: houegbadja/achat-du-pays
  enonce: Chaque nouveau roi du Danxomè « achète le pays ». Il offre environ deux cents cauris aux représentants des anciennes familles du plateau et répète ainsi le geste de Houégbadja envers les chefs guédévi.
  statut: atteste
  source: HOU p. 15 et note 7
  variante: null
  note: Houenoude s'appuie sur Ahanhanzo-Glèlè, 1974, p. 112. Le Hérissé dit aussi que Houégbadja « acheta le Danhomé » (LH p. 84 env.).
  verifie_par: null

- id: houegbadja/justice-du-roi
  enonce: Houégbadja interdit la vengeance personnelle et toute autre justice que la sienne. Un de ses fils enfreint l'interdit et le paie de sa vie.
  statut: tradition
  source: LH p. 73 env. et p. 290
  variante: null
  note: Il punit de mort l'assassinat, l'incendie, le vol, le viol et la désertion. Le Hérissé pense que ces lois ne valaient que pour les groupes déjà soumis (LH p. 290, note 2).
  verifie_par: null

- id: houegbadja/tetes
  enonce: Houégbadja interdit de décapiter les morts, dont les crânes étaient volés pour faire des amulettes. Il crée dans chaque village des agents funéraires, les dokpègan.
  statut: tradition
  source: LH p. 160-161 env. et p. 290
  variante: null
  note: Chant rapporté par Le Hérissé, « Le roi a acheté nos têtes sur nos cous ».
  verifie_par: null

- id: houegbadja/inalienable
  enonce: Toute personne née sur le sol du Danxomè est inaliénable. Elle ne peut pas être vendue comme esclave, et le roi lui-même ne peut pas passer outre.
  statut: atteste
  source: HOU p. 16 ; LH p. 56 env.
  variante: null
  note: Le principe est attesté. Son attribution à Houégbadja relève de la tradition (LH p. 291). Le Hérissé ajoute que, selon certains, des criminels dahoméens complétaient parfois les convois de captifs (LH p. 56 env.).
  verifie_par: null

- id: houegbadja/roi-heritier
  enonce: Houégbadja partage les insignes de son père entre les chefs soumis, puis déclare que le roi héritera désormais de ses sujets, « même du chasse-mouches du lépreux ».
  statut: tradition
  source: LH p. 84 env.
  variante: null
  note: Selon Le Hérissé, ce droit est resté symbolique, les biens étant rendus à la famille.
  verifie_par: null

- id: houegbadja/festins
  enonce: Houégbadja nourrit les rois voisins à ses réunions, là où son rival Aouisou n'offrait rien. Ils décident de ne plus s'asseoir devant lui et de se couvrir le front de poussière. Le roi de Saklo refuse, et Houégbadja le fait frapper de nuit.
  statut: tradition
  source: LH p. 24 et p. 289
  variante: null
  note: Le Hérissé y voit l'origine du salut dû au roi.
  verifie_par: null

- id: houegbadja/redevance
  enonce: Les chefs alliés offrent d'abord des produits de leurs champs pour remercier Houégbadja de ses festins. Il finit par les exiger.
  statut: tradition
  source: LH p. 86 env.
  variante: null
  note: Cette redevance, le kouzou, est étendue ensuite à chaque pays conquis.
  verifie_par: null

- id: houegbadja/argent-du-sommeil
  enonce: Houégbadja crée un impôt par personne pour acheter les premiers fusils.
  statut: tradition
  source: LH p. 83 env.
  variante: null
  note: Le Hérissé écrit « aurait été créé ».
  verifie_par: null

- id: houegbadja/premiers-fusils
  enonce: Les premiers fusils arrivent sous Houégbadja, en petit nombre. Ses guerriers se battent surtout au casse-tête et à la fronde, contre les arcs des Guédévi.
  statut: tradition
  source: LH p. 59-60 env.
  variante: null
  note: Selon un récit, le chef qui fournit les fusils en avait retiré les pierres. Son nom est illisible dans le texte Gallica, Gbédiga ?
  verifie_par: null

- id: houegbadja/maxime
  enonce: La maxime « faire un Danxomè toujours plus grand » est attribuée à Houégbadja.
  statut: tradition
  source: HOU p. 16 et note 9
  variante: null
  verifie_par: null

- id: houegbadja/propriete
  enonce: On prête à Houégbadja la parole « Ce que le pauvre acquerra lui appartiendra ». Il interdit aussi aux particuliers d'emprisonner quelqu'un chez eux.
  statut: tradition
  source: LH p. 54 env.
  variante: null
  verifie_par: null

- id: houegbadja/salut-du-migan
  enonce: Houégbadja fixe le salut que le Migan doit aux princes.
  statut: tradition
  source: LH p. 33 env.
  variante: null
  verifie_par: null
```

### Sa trace aujourd'hui

```yaml
- id: houegbadja/huntonji
  enonce: À Abomey, le quartier Huntonji regroupe des lignées fidèles à la mémoire de Houégbadja.
  statut: atteste
  source: HOU p. 22-23
  variante: null
  note: Le toxosu associé à ce roi s'appelle Aligodae. Son temple est lié au palais.
  verifie_par: null
```

## La cour sous Houégbadja

Ces trois lignes disent quels conseillers peuvent parler dans les cartes de ce règne.

```yaml
- id: cour/migan-ancien
  enonce: La charge de Migan existe avant l'arrivée à Abomey. À l'origine, le Migan est le bourreau.
  statut: tradition
  source: LH p. 37 env.
  variante: null
  verifie_par: null

- id: cour/mehou-tegbessou
  enonce: La charge de Mêhou n'est créée que sous Tegbessou.
  statut: tradition
  source: LH p. 40 env.
  variante: null
  verifie_par: null

- id: cour/yovogan-agadja
  enonce: La charge de Yovogan est créée par Agadja après la conquête de Savi.
  statut: tradition
  source: LH p. 41 env.
  variante: null
  verifie_par: null
```

Conséquence pour le jeu : dans le règne de Houégbadja, ni Mêhou ni Yovogan. Le roi conduit lui-même ses guerriers (LH p. 58-59 env.).

**Corrigé le 6 octobre.** Cette fiche concluait aussi à l'absence de chef de guerre, faute de source. Le texte complet de Le Hérissé en donne deux : le Gaou et le Posou apparaissent dans les récits de guerre dès les premiers rois (LH p. 66-67 env., entrée `cour/gaou-posou` dans la fiche d'Agadja). Ils sont donc disponibles ici.

Les voix disponibles et sourcées sont le Migan, le Gaou et le Posou, le prince Akaba, le gardien de la source, le tambourinaire, un dokpègan, les chefs alliés.

## Divergences entre les sources

| Sujet | Le Hérissé | Houenoude, Vido |
| --- | --- | --- |
| Dates du règne | 1650-1680 | 1645-1685 |
| Mort d'Akpahè | Sous Dakodonou | Par Aho, le futur Houégbadja |
| Le vendeur d'eau | Di, un Nagot, tué | Zanhunu, décapité |
| Sens du nom de règne | Réponse à l'affront d'Agbokanzô | Embûches, refus de vivre à Houawé |
| Départ de Gangnihessou | Chercher des objets de culte | Se faire sacrer |

Le carnet du joueur montre les deux versions pour les trois premières lignes.

## Proposition pour le jeu : les trois institutions

Le cahier des charges prévoit trois cartes d'institution dont les marques durent toute la dynastie. Voici les trois que la fiche soutient le mieux. C'est un choix de conception, pas de l'histoire.

| Carte | Entrée | Marque posée | Pourquoi celle-ci |
| --- | --- | --- | --- |
| L'eau de la source | `houegbadja/source-dido` | `eau_libre` ou `peages_gardes` | Deux sources la racontent ; elle pose Greniers contre Trésor dès la première minute |
| La justice du roi | `houegbadja/justice-du-roi` | `justice_du_roi` ou `justice_des_clans` | Le dilemme est déjà dans le récit : le roi fait exécuter son propre fils |
| Né ici, jamais vendu | `houegbadja/inalienable` | `inalienable` ou non | Le seul principe attesté par une source de rang 1 ; il prépare les cartes de la traite des règnes suivants |

En réserve : l'achat du pays, le roi héritier de ses sujets, les dokpègan.

Si le joueur refuse une institution que la tradition attribue à Houégbadja, le verso doit le dire en une ligne.

## Ce qui manque

1. **Les pages exactes de Le Hérissé hors du chapitre d'histoire.** Toutes les mentions « env. » sont à confirmer sur Gallica.
2. ~~**L'autre filiation.**~~ Levé le 6 octobre : GET p. 27 le dit fils de Gangnihessou et neveu de Dako. L'entrée `houegbadja/filiation` passe en `debattu` et porte les deux versions.
3. **Le doute sur la légende de Dan.** D'autres récits attribuent le meurtre de Dan à Akaba, et l'historienne Edna Bay doute de l'histoire entière. Je ne l'ai lu que dans une encyclopédie en ligne, qui n'est pas une source admise. À sourcer avant d'en faire une variante.
4. **Aucun témoin de l'époque.** Les sources lues ne citent aucun document du XVIIe siècle sur ce règne.
5. ~~**Les bas-reliefs.**~~ Levé le 6 octobre : voir `houegbadja/emblemes`. Restent à relever dans GET les bas-reliefs des autres règnes.
6. **Le fon.** La sentence du nom de règne et les mots dokpègan, toxosu, Migan sont à faire vérifier par un locuteur avant d'entrer dans `_conventions.md`.
7. **Les lieux.** La source Didô, le marché de Bohicon dont Aho aurait planté les arbres (LH p. 283) et le tombeau d'Agrigomè sont décrits en 1911. Leur état actuel est à vérifier avant toute fiche de lieu.
