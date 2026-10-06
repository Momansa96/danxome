# Agadja — fiche de bible

État : première version du 6 octobre 2026. Aucune ligne n'a encore été relue par un historien (`verifie_par: null` partout).

Agadja règne au début du XVIIIe siècle. C'est sous lui que le royaume atteint la mer, entre en contact avec les Européens, et que la traite entre dans son histoire. Comme pour Houégbadja, l'essentiel du récit vient de la tradition orale de la famille royale notée en 1911 : la fiche compte donc beaucoup d'entrées `tradition` et peu d'entrées `atteste`.

## Sources de cette fiche

| Sigle | Source | Rang | Ce qu'elle apporte |
| --- | --- | --- | --- |
| LH | Auguste Le Hérissé, *L'ancien royaume du Dahomey*, Larose, 1911, texte Gallica ark:/12148/bpt6k209284r | 2 | Le récit du règne, le nom, la devise, les armoiries, les institutions |
| GET | Piqué et Rainer, *Palace Sculptures of Abomey*, Getty, p. 27-28 | 3 | L'emblème et la devise ; hors de ce champ, ses affirmations sont notées en variante |

Manque un travail d'historien en accès libre (rang 1). Tant qu'il n'est pas lu, aucune entrée de cette fiche n'est `atteste` par le rang 1.

### Quatre précautions de lecture

- **Qui parle dans Le Hérissé.** Le chapitre d'histoire traduit les récits d'Agbidinoukoun, chef de canton et frère de Béhanzin (LH p. 271-273). C'est la version de la famille royale, recueillie par un administrateur colonial. Le Hérissé signale lui-même qu'elle arrange certains points : l'appartenance continue d'Allada à Abomey est, écrit-il, « une thèse très chère » à cette famille (LH p. 277, note).
- **Les pages.** Elles sont désormais calées sur la table des matières de l'ouvrage, qui donne les débuts de chapitre et de section. Le récit du règne est ainsi borné exactement : p. 294 à 299. Partout ailleurs la page est estimée à l'intérieur de la section qui la contient, et porte la mention « env. ».
- **La qualité du texte.** Gallica annonce un taux de reconnaissance automatique de 94 %. Environ un caractère sur dix-sept est donc faux : tout nom propre, tout mot fon relevé ici est à relire sur la vue image avant d'entrer dans une carte.
- **Le champ déclaré de GET.** Le Getty est au rang 3 pour les emblèmes, les devises et les bas-reliefs. Hors de ce champ, sa version se note en `variante` et ne déloge pas Le Hérissé.

### Les statuts

- `atteste` : un travail de rang 1 l'affirme comme un fait, ou l'auteur d'une source le constate lui-même sur place. Une source de rang 3 vaut `atteste` **à l'intérieur de ce qu'elle déclare traiter**, et là seulement : pour GET, les emblèmes, les devises et les bas-reliefs. Hors de ce champ, sa version se note en `variante` sans déloger une source de rang supérieur.
- `tradition` : rapporté comme récit, sans autre preuve.
- `debattu` : les sources lues se contredisent. Le champ `variante` donne l'autre version.

## Entrées

### Identité, nom, dates

```yaml
- id: agadja/dates
  enonce: Agadja règne de 1708 à 1728.
  statut: debattu
  source: LH p. 16 env. et p. 294
  variante: Le Getty le fait régner de 1708 à 1732, et fait commencer Tegbessou en 1732 au lieu de 1728 (GET p. 11 et 28).
  note: Les deux sources s'accordent sur le début du règne et divergent sur sa fin. Le jeu affiche « vers 1708-1728 », version de la source de rang supérieur, tant qu'un rang 1 n'a pas tranché.
  verifie_par: null

- id: agadja/filiation
  enonce: Agadja est le frère puîné des jumeaux Akaba et Hangbè, donc fils de Houégbadja. Avant de régner il porte le nom de Dôsou, que reçoit tout frère puîné de jumeaux.
  statut: tradition
  source: LH p. 16 env. et p. 294
  variante: null
  note: GET p. 28 le dit fils de Houégbadja et de Nan Adonon, et frère d'Akaba, ce qui concorde. Le nom de la mère n'apparaît pas chez Le Hérissé.
  verifie_par: null

- id: agadja/succession-hors-regle
  enonce: Son avènement transgresse l'hérédité de père en fils. Akaba le désigne pour éviter que les descendances des deux jumeaux ne se partagent le royaume, la loi sur les jumeaux obligeant à les traiter d'égale façon.
  statut: tradition
  source: LH p. 294
  variante: null
  note: Le chroniqueur présente cette entorse comme une sagesse. C'est un récit de légitimation, à lire comme tel.
  verifie_par: null

- id: agadja/nom-de-regne
  enonce: Son nom de règne vient de la sentence « Naki dja ayadja, ma'gnon zô dû », le bois encore en branches ne peut être mis au feu.
  statut: tradition
  source: LH p. 16 env.
  variante: null
  note: Le Hérissé y lit que les fils de Houégbadja n'ont pas fini leur carrière et doivent encore donner un roi au royaume. La graphie fon est celle du texte Gallica, à relire sur l'image et à faire vérifier par un locuteur.
  verifie_par: null

- id: agadja/devise
  enonce: Sa devise compare son règne au sagbadjou, qui ne fructifie pas au temps des haricots mais fructifie après eux et produit davantage.
  statut: tradition
  source: LH p. 16 env.
  variante: null
  note: Elle affirme sa supériorité sur son frère Akaba. Le Hérissé donne le sagbadjou pour une courge sauvage grimpante, avec un point d'interrogation.
  verifie_par: null

- id: agadja/emblemes
  enonce: Ses emblèmes figurent une embarcation européenne.
  statut: atteste
  source: GET p. 28
  variante: null
  note: Relevé dans le champ que GET déclare traiter. Le Hérissé décrit un bateau et une pagaie (LH p. 16 env. et planche I), GET une caravelle européenne : les deux se recoupent sur l'embarcation, pas sur la pagaie.
  verifie_par: null

- id: agadja/surnom
  enonce: La conquête de Savi lui vaut le surnom de Dosou Hounyito, Dosou le preneur de bateaux, que les armoiries expriment.
  statut: tradition
  source: LH p. 16 env.
  variante: null
  verifie_par: null
```

### La marche vers la mer

```yaml
- id: agadja/heritage-territorial
  enonce: À son avènement, tout le plateau d'Abomey est acquis, et le royaume déborde au sud jusqu'à la Lama, à l'est jusqu'au pays de Za, au nord jusqu'à Dona.
  statut: tradition
  source: LH p. 294
  variante: null
  note: C'est ce qui rend possible une guerre lointaine, que les règnes précédents ne pouvaient pas mener.
  verifie_par: null

- id: agadja/vengeance-oueme
  enonce: Sa première campagne vise Asto-Ouèsa, sur l'Ouémè, pour venger deux de ses frères tués par les guerriers du roi de l'Ouémè sous le règne d'Akaba.
  statut: tradition
  source: LH p. 294
  variante: null
  note: Le chroniqueur ajoute que chaque roi suivant a mené au moins une razzia sur l'Ouémè, et qu'en 1911 aucun prince n'acceptait de dormir sous le même toit qu'un homme de cette région.
  verifie_par: null

- id: agadja/cause-de-savi
  enonce: Houfon, roi de Savi, avait acheté comme esclaves des Dahoméens faits prisonniers lors d'une guerre malheureuse. Il refuse de les échanger et fait remettre à l'envoyé d'Agadja des présents considérables, en demandant si le roi du Danxomè pourrait en offrir autant.
  statut: tradition
  source: LH p. 37-40 env. et p. 295-296
  variante: null
  note: Agadja répond en faisant aligner par son Migan des crânes d'ennemis entre lesquels il fait passer les messagers, leur disant que sa seule richesse est en dépouilles d'ennemis. Le même épisode est raconté deux fois dans l'ouvrage, une fois dans le chapitre des dignitaires, une fois dans celui d'histoire.
  verifie_par: null

- id: agadja/savi
  enonce: Agadja conquiert Savi, ce qui porte la domination d'Abomey jusqu'à la mer.
  statut: tradition
  source: LH p. 294 et p. 296
  variante: null
  note: Le Hérissé date la guerre de Savi de 1727 dans ses propres notes, et la prise du 7 février 1727. GET situe la conquête d'Allada et de Ouidah entre 1724 et 1727 (GET p. 11). Les deux sources convergent sans qu'aucune soit de rang 1.
  verifie_par: null

- id: agadja/naghèzè
  enonce: Na-Ghézé, fille d'Agadja mariée au roi de Savi, est prévenue en secret et humidifie les poudres de la place la nuit de l'attaque.
  statut: tradition
  source: LH p. 296
  variante: null
  note: Le chroniqueur attribue la victoire à cette ruse autant qu'aux armes. Une version recueillie hors d'Abomey dit la même chose sans la nommer.
  verifie_par: null

- id: agadja/littoral
  enonce: Après Savi tombent Zôgbô, Fori-ouê et Godomè. Le roi de Godomè est mis à mort pour avoir tenté d'empêcher les Européens de vendre leurs meilleurs produits au Danxomè.
  statut: tradition
  source: LH p. 294 et p. 298
  variante: null
  verifie_par: null

- id: agadja/mesure-du-royaume
  enonce: Agadja fait mesurer en bambous la distance du palais à la plage de Ouidah, pour connaître les dimensions de son royaume vers le sud.
  statut: tradition
  source: LH p. 298
  variante: null
  note: Le chiffre donné par le texte Gallica et la longueur du bambou étalon sont douteux à la lecture automatique. À relire sur l'image avant d'entrer dans une carte.
  verifie_par: null

- id: agadja/deuil-de-sa-mere
  enonce: Apprenant la mort de sa mère deux jours après son départ en guerre, Agadja jure de ne jamais profiter personnellement des objets et des liqueurs que la conquête lui permet d'acheter aux Européens, et tient parole jusqu'à sa mort.
  statut: tradition
  source: LH p. 297-298
  variante: null
  note: De là vient, selon le chroniqueur, l'usage de verser quelques gouttes au sol avant de boire, et celui de ne pas offrir d'alcool sur l'autel des Tohosou des rois sans l'avoir fait d'abord sur celui d'Agadja.
  verifie_par: null

- id: agadja/gboouele
  enonce: Au nord, Agadja porte trois campagnes contre Gboouèlè, près de Paouignan, sans que la soumission dure : le pays se reconstitue et se donne un nouveau roi.
  statut: tradition
  source: LH p. 298-299
  variante: null
  verifie_par: null

- id: agadja/ataki
  enonce: Ataki de Bozoumé, qui avait poussé ses guerriers jusqu'auprès d'Abomey, est vaincu puis contraint par dérision de balayer chaque matin devant le palais.
  statut: tradition
  source: LH p. 299
  variante: null
  note: Le Hérissé situe encore de son temps la place dite Ataki-ba-ya, où le supplice s'accomplissait, et la mentionne aussi dans sa description du palais.
  verifie_par: null

- id: agadja/allada
  enonce: Selon la version de la famille royale d'Abomey, Allada n'a jamais cessé de lui appartenir : le chef parti fonder Abomey l'avait seulement confiée à un parent.
  statut: debattu
  source: LH p. 277 et p. 294-297
  variante: Une version recueillie hors d'Abomey dit qu'Agadja, dont les guerriers avaient dû traverser Allada pour aller combattre Savi et avaient été dénoncés par son roi, attaqua celui-ci au retour, le tua et annexa son royaume.
  note: Le Hérissé signale lui-même que la continuité d'Allada est « une thèse très chère » à la famille royale, et donne la version contraire « sous toute réserve », faute d'avoir pu la contrôler. Il date par ailleurs la reprise d'Allada de 1727 dans une note de son chapitre d'histoire.
  verifie_par: null
```

### La traite et les sacrifices

```yaml
- id: agadja/traite
  enonce: C'est sous Agadja que la puissance dahoméenne dépasse les limites du pays d'Abomey, et que le contact avec les commerçants européens de Ouidah fait connaître la traite des esclaves aux Dahoméens.
  statut: tradition
  source: LH p. 51-52 env.
  variante: null
  note: C'est l'entrée de la traite dans l'histoire du royaume, donc dans le jeu. Les règles de traitement de la section 5 du cahier des charges s'appliquent sans exception à toute carte qui en découle.
  verifie_par: null

- id: agadja/coutumes-sacrifices
  enonce: À la même époque, les sacrifices humains, qui existaient déjà, sont érigés en coutume annuelle et solennelle en l'honneur des rois de la dynastie.
  statut: tradition
  source: LH p. 51-52 env. et p. 297
  variante: null
  note: Le cahier des charges tranche leur traitement en jeu, section 5 : mentionnés, jamais montrés, jamais transformés en mécanique. Aucune carte ne les détaille.
  verifie_par: null

- id: agadja/fete-d-allada
  enonce: Vainqueur de Savi, Agadja organise une fête à Allada devant ses guerriers. Deux tribunes sont dressées, le Migan s'agenouille près de l'une et le chef de guerre près de l'autre, et chacun reçoit du roi un esclave avec l'autorisation de le vendre.
  statut: tradition
  source: LH p. 51-52 env. et p. 297
  variante: null
  note: Le même épisode est raconté dans le chapitre des esclaves et dans celui d'histoire, avec deux esclaves sacrifiés en plus des deux donnés.
  verifie_par: null

- id: agadja/fusils-contre-captifs
  enonce: Maîtres du commerce de Ouidah après Savi, les rois n'autorisent la traite à leurs sujets qu'en prélevant un fusil et un baril de poudre sur les marchandises échangées contre un captif.
  statut: tradition
  source: LH p. 59-60 env.
  variante: null
  note: Le Hérissé rapporte la règle pour les rois en général après Savi, sans la dater du seul règne d'Agadja. Elle lie directement la traite à l'armement, ce que le jeu doit rendre sans compteur ni récompense.
  verifie_par: null

- id: agadja/kouzou-littoral
  enonce: Ouidah et Savi acquittent la redevance sur les produits agricoles, le kouzou, dès le règne d'Agadja.
  statut: tradition
  source: LH p. 87 env.
  variante: null
  verifie_par: null
```

### Ce qu'il institue

```yaml
- id: agadja/yovogan
  enonce: La charge de Yovogan est créée par Agadja après la conquête de Savi, qui l'a mis en relation avec les Européens de la côte. Le Yovogan est un gouverneur, à qui sont soumises toutes les affaires entre Dahoméens et Européens de la côte.
  statut: tradition
  source: LH p. 41 env.
  variante: null
  note: Le Hérissé écrit que le Yovogan en rend compte au roi par l'intermédiaire du Méhou. C'est l'état tardif de la charge : le Méhou n'est créé que sous Tegbessou (voir cour/mehou-tegbessou). Le circuit décrit ne peut donc pas valoir pour le règne d'Agadja lui-même.
  verifie_par: null

- id: agadja/espions-eclaireurs
  enonce: L'institution des espions-éclaireurs revient à Agadja. Ils tiennent de l'espion en paix et de l'éclaireur en campagne, et parcourent longtemps à l'avance le pays que l'armée doit attaquer.
  statut: tradition
  source: LH p. 63-64 env.
  variante: null
  note: Le Hérissé rapporte qu'ils se chargeaient aussi de fournir au roi les prétextes de guerre qu'il souhaitait. C'est une institution de renseignement et de propagande, pas seulement de reconnaissance.
  verifie_par: null

- id: agadja/roi-hors-du-combat
  enonce: Agadja ayant été blessé au bras en combattant, le roi cesse de se risquer à la tête de ses guerriers et les suit désormais à distance.
  statut: tradition
  source: LH p. 66 env.
  variante: null
  note: Ce point ferme une possibilité de mise en scène : après Agadja, aucune carte ne peut montrer le roi au premier rang d'une bataille.
  verifie_par: null

- id: agadja/maison-a-etage
  enonce: Une des deux grandes maisons à étage en pisé du palais d'Abomey a été élevée par Agadja.
  statut: atteste
  source: LH appendice V p. 367 env. et planche XI
  variante: null
  note: Constat de Le Hérissé sur place en 1911, qui en publie une photographie à l'état de ruines. Ces maisons dominent les places publiques en façade du palais. À recouper avec une source récente sur l'état du site avant toute fiche de lieu.
  verifie_par: null

- id: agadja/marche-adja
  enonce: Le marché Adja, tenu d'abord dans les Oua-Ouè, est installé à Abomey sous le règne d'Agadja.
  statut: tradition
  source: LH appendice I p. 355 env.
  variante: null
  note: Le Hérissé précise qu'il se tenait de son temps à l'emplacement de l'école française, et que sa place fut choisie pour presque tous les sacrifices humains.
  verifie_par: null

- id: agadja/enfants-adulterins
  enonce: Agadja, comme Akaba avant lui, ayant eu des enfants d'une femme qui ne lui appartenait pas, ne revendique aucune autorité sur eux au profit de la famille royale.
  statut: tradition
  source: LH p. 212 env. et p. 246 env.
  variante: null
  note: Le Hérissé y voit l'application de la loi attribuée à Houégbadja selon laquelle ce que le pauvre acquiert lui appartient. Voir houegbadja/propriete.
  verifie_par: null

- id: agadja/porte-clefs
  enonce: Une épouse d'Agadja, gardienne des clefs de ses magasins, tente d'acheter l'appui des Nagots avec des cadeaux prélevés sur le trésor, pour faire désigner son fils roi à la place de Tegbessou.
  statut: tradition
  source: LH p. 29-30 env.
  variante: null
  note: De cet épisode naît, sous Tegbessou, l'institution de garde-magasins masculins aux charges non héréditaires. Le chapitre d'histoire raconte la même intrigue autrement, avec du corail envoyé aux Nagots.
  verifie_par: null
```

### Les cultes qu'il importe

```yaml
- id: agadja/dangbe
  enonce: Agadja achète et fait connaître au Danxomè le culte du bon serpent Dangbè, honoré par le roi de Savi qu'il vient de vaincre.
  statut: tradition
  source: LH p. 110 env.
  variante: null
  note: Le Hérissé explique que les rois achetaient les fétiches des vaincus pour s'en concilier la faveur après avoir détruit le pays qui les honorait. Le temple le plus renommé de ce culte est à Ouidah.
  verifie_par: null

- id: agadja/sakpata
  enonce: Le culte de Sakpata, la variole, est importé sous Agadja, après une campagne où la maladie décima les guerriers plus que les armes ennemies.
  statut: tradition
  source: LH p. 127 env.
  variante: null
  note: Le Hérissé ajoute que les rois n'ont jamais tenu les prêtres de ce culte en estime et leur ont interdit le tam-tam.
  verifie_par: null

- id: agadja/fa
  enonce: La consultation de Fa, le Destin, aurait été apprise des pays nagots sous le règne d'Agadja, après une défaite annoncée par un devin ennemi.
  statut: tradition
  source: LH p. 147 env.
  variante: null
  note: Le Hérissé écrit « auraient été importés » et appuie l'attribution sur des arguments de langue, les noms des signes étant nagots. Deux Dahoméens seraient allés l'apprendre.
  verifie_par: null

- id: agadja/tohosou-kpelou
  enonce: Le Tohosou personnel d'Agadja porte un nom propre, et son autel reçoit l'alcool avant celui des Tohosou des autres rois.
  statut: tradition
  source: LH p. 123 env. et p. 298
  variante: null
  note: Cette préséance découle du serment d'Agadja de ne jamais profiter des liqueurs venues des Européens. Le nom relevé dans le texte Gallica est à confirmer sur l'image.
  verifie_par: null
```

### Ce que les sources ne tranchent pas

```yaml
- id: agadja/femmes-guerrieres
  enonce: La création du corps permanent de femmes guerrières revient à Ghézo, et non à Agadja.
  statut: debattu
  source: LH p. 67 env. et p. 322 env.
  variante: Le Getty écrit qu'Agadja forma un corps d'élite de femmes guerrières devenu tradition dynastique, et qu'il s'en aida dans les années 1720 pour soumettre Ouidah (GET p. 13 et 28).
  note: La divergence est frontale et porte sur l'image la plus connue du royaume. Le Hérissé reste dans enonce, son rang étant supérieur, et le sujet sort du champ que GET déclare traiter. Aucune carte ne met en scène de femme guerrière sous Agadja tant qu'une source de rang 1 n'a pas tranché.
  verifie_par: null
```

## La cour sous Agadja

Qui peut parler dans les cartes de ce règne.

```yaml
- id: cour/gaou-posou
  enonce: Deux grands chefs militaires, le Gaou et le Posou, apparaissent dans les récits de guerre dès les premiers rois. Ils répondent aux deux grands chefs administratifs et ne sont jamais choisis parmi les princes.
  statut: tradition
  source: LH p. 66-67 env.
  variante: null
  note: Cette entrée corrige la conclusion de la fiche de Houégbadja, qui concluait à l'absence de chef de guerre faute de source. Le Gaou figure nommément dans le récit de la fête d'Allada après Savi.
  verifie_par: null
```

Disponibles et sourcés pour ce règne : le **Migan**, le **Gaou** et le **Posou**, le **Yovogan** à partir de la conquête de Savi, la **Kpojito** mère du roi jusqu'à sa mort pendant la campagne, et **Na-Ghézé**, fille du roi mariée à l'ennemi.

Exclus : le **Mêhou**, qui n'existe qu'à partir de Tegbessou (`cour/mehou-tegbessou`), et toute **femme guerrière**, tant que la divergence ci-dessus n'est pas tranchée.

## Divergences entre les sources

| Sujet | Le Hérissé (rang 2) | Getty (rang 3) |
| --- | --- | --- |
| Fin du règne | 1728 | 1732 |
| Rang dans la liste des rois | Quatrième | Cinquième, la liste commençant par Gangnihessou |
| Armoiries | Un bateau et une pagaie | Une caravelle européenne |
| Conquête de la côte | Savi, 1727 | Allada et Ouidah, 1724-1727 |
| Femmes guerrières | Créées par Ghézo | Formées par Agadja |
| Allada | N'a jamais cessé d'appartenir à Abomey | Conquise entre 1724 et 1727 |

Le carnet du joueur montre les deux versions pour les femmes guerrières et pour Allada, qui sont les deux divergences qu'une carte rencontrera.

## Proposition pour le jeu : le temps fort « la marche vers la mer »

Le cahier des charges prévoit une carte de campagne en quatre étapes, d'Abomey à la mer. Voici les quatre que la fiche soutient le mieux. C'est un choix de conception, pas de l'histoire.

| Étape | Entrée | Ce qui se joue |
| --- | --- | --- |
| L'affront | `agadja/cause-de-savi` | Répondre aux présents de Houfon, ou répondre par les crânes. Trésor contre Ancêtres |
| La reconnaissance | `agadja/savi` | Attendre le rapport des éclaireurs, ou marcher tout de suite. Armée contre Greniers |
| La fille du roi | `agadja/naghèzè` | Se fier à Na-Ghézé, ou n'en rien faire. Le seul choix du temps fort qui dépende d'une personne, pas d'un calcul |
| Ce que la mer apporte | `agadja/traite` | La carte qui ouvre la traite. Elle pose la marque que tous les règnes suivants liront |

La quatrième étape est la seule du jeu où le Trésor monte sans qu'aucun chiffre paraisse. Les règles de la section 5 du cahier s'y appliquent sans exception : aucun nombre de captifs, aucune animation de gain, le son se coupe.

## Ce qui manque

1. **Aucune source de rang 1.** C'est le manque principal, et il est le même que pour Houégbadja. Tant qu'un travail d'historien en accès libre n'est pas lu, cette fiche ne porte qu'une entrée attestée, et elle l'est par un constat sur place, pas par un historien.
2. **Les pages « env. ».** Elles sont maintenant bornées par la table des matières, qui donne le début de chaque section. Le récit du règne est exact (p. 294-299) ; le reste reste à confirmer sur la vue image.
3. **Le texte automatique.** À 94 % de reconnaissance, les noms propres et les mots fon relevés ici sont douteux : le nom du Tohosou, celui de la plante de la devise, le chiffre de la mesure du royaume, le nom du roi de Godomè.
4. **Le fon.** La sentence du nom de règne et la devise sont à faire vérifier par un locuteur avant d'entrer dans `_conventions.md`.
5. **L'orthographe du pays vaincu.** Le Hérissé écrit Savi, Houèda, Pèda et Glèlinuè ; le Getty écrit Xweda. Aucun de ces noms n'est encore dans `_conventions.md`.
6. **Les lieux.** La maison à étage d'Agadja, la place dite Ataki-ba-ya et l'emplacement du marché Adja sont décrits en 1911. Leur état actuel est à vérifier avant toute fiche de lieu.
7. **La traite vue d'ailleurs.** Tout ce que la fiche en dit vient de la tradition de la cour d'Abomey. Une source de rang 1 est indispensable avant d'écrire la moindre carte sur ce sujet : c'est le point du jeu où une erreur coûterait le plus cher.
