var e=`# FilMaNH – Manuel

FilMaNH sait combien de filament il reste sur vos bobines. Après chaque impression, il en déduit lui-même la
consommation. Le programme tourne sur votre ordinateur, sans compte et sans cloud.

Vous débutez\xA0? Le [démarrage rapide](#démarrage-rapide) suffit pour commencer. Vous chercherez le reste quand vous en
aurez besoin.

- [Démarrage rapide](#démarrage-rapide)

1. [Installation](#1-installation)
2. [Première configuration](#2-première-configuration)
3. [Fonctionnement de FilMaNH](#3-fonctionnement-de-filmanh)
4. [Vue d’ensemble](#4-vue-densemble)
5. [Bobines](#5-bobines)
6. [Imprimantes](#6-imprimantes)
7. [Vérifier un fichier d’impression](#7-vérifier-un-fichier-dimpression)
8. [Plan d’impression](#8-plan-dimpression)
9. [Historique](#9-historique)
10. [Projets](#10-projets)
11. [Modèles](#11-modèles)
12. [Statistiques](#12-statistiques)
13. [Achats](#13-achats)
14. [Ventes](#14-ventes)
15. [Réglages](#15-réglages)
16. [En arrière-plan](#16-en-arrière-plan)
17. [Clavier et scanner](#17-clavier-et-scanner)
18. [Données et confidentialité](#18-données-et-confidentialité)
19. [Questions fréquentes](#19-questions-fréquentes)

---

## Démarrage rapide

Cinq étapes jusqu’à la première impression qui se déduit toute seule\xA0:

1. **Installer et lancer.** Les imprimantes et l’ordinateur doivent être sur le même réseau. Plus de détails sous
   [Installation](#1-installation).
2. **Ajouter les imprimantes.** Au premier lancement, FilMaNH les cherche lui-même. Vous les confirmez une par une.
3. **Saisir les bobines.** FilMaNH reconnaît les bobines Bambu avec RFID dès que vous les chargez. Pour toutes les
   autres, cliquez sur **Nouvelle bobine** et tapez par exemple «\xA0sunlu petg blanc\xA0». Le catalogue remplit le reste.
4. **Attribuer les bobines.** Cliquez sur un emplacement de l’imprimante et choisissez la bobine qui s’y trouve.
5. **Imprimer comme d’habitude.** Quand l’impression est terminée, la consommation est déjà déduite.

Vous n’avez rien d’autre à régler. Laissez de préférence FilMaNH tourner en arrière-plan\xA0: il ne manquera ainsi aucune
impression. Si vous préférez qu’on vous montre tout, lancez la **Visite guidée** au premier lancement ou plus tard
sous Réglages › **Aide**.

**Et ensuite\xA0?**

| Je veux … | C’est ici |
|---|---|
| savoir si le filament suffit pour une impression | [Vérifier un fichier d’impression](#7-vérifier-un-fichier-dimpression) |
| voir ce qu’une impression a coûté | [Historique](#9-historique) et [Coûts](#coûts) |
| planifier plusieurs impressions | [Plan d’impression](#8-plan-dimpression) |
| avoir un stock exact | [Peser](#peser) |
| coller des étiquettes imprimées ou NFC sur mes bobines | [Étiquettes](#étiquettes) |
| ranger mes modèles 3D | [Modèles](#11-modèles) |
| utiliser mon téléphone | [iPhone](iphone.md) et [Android](android.md) |
| écrire des factures | [Ventes](#14-ventes) |
| comprendre ce qui ne va pas | [Questions fréquentes](#19-questions-fréquentes) |

## 1. Installation

La version actuelle se trouve sur GitHub sous [Releases](https://github.com/NikolausH76/FilMaNH/releases/latest).

**Mac** (Apple Silicon et Intel)\xA0: ouvrez \`FilMaNH….dmg\` et faites glisser FilMaNH dans le dossier
«\xA0Applications\xA0». Au premier lancement, macOS demande si vous voulez ouvrir cette app venue d’Internet. Apple l’a
vérifiée, vous pouvez accepter.

Ne lancez pas FilMaNH directement depuis le DMG, les mises à jour n’y fonctionnent pas. Si c’est déjà fait, le bouton
**Déplacer vers Applications** de la vue d’ensemble règle le problème.

**Windows 10 et 11** (64 bits)\xA0: lancez \`FilMaNH….exe\`. Si Windows affiche «\xA0Windows a protégé votre
ordinateur\xA0», cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**. Vous n’avez pas besoin
des droits d’administrateur.

**Sur l’imprimante**, il n’y a rien à changer avec Bambu Lab et la Snapmaker U1. Anycubic, l’Elegoo Centauri Carbon 2
et le plus souvent Flashforge ont besoin du mode LAN, voir [Autres imprimantes](#autres-imprimantes-expérimental).

**Pare-feu\xA0:** s’il y en a un entre l’ordinateur et une imprimante Bambu, ces ports doivent être ouverts\xA0: 8883
(état), 990 (fichiers d’impression) et, pour la caméra, 322 (vidéo) ou 6000 (images fixes).

## 2. Première configuration

Au premier lancement, FilMaNH vous propose une **Visite guidée**. Elle configure tout avec vous, puis vous montre
chaque section. L’endroit présenté est entouré d’un cadre et une voix l’explique en allemand ou en anglais. Le
haut-parleur coupe le son, les flèches changent d’étape, Échap termine la visite.

FilMaNH cherche ensuite les imprimantes sur le réseau et demande pour chacune si elle est à vous.

![Imprimante trouvée](images/02-setup-suche.png)

- **Code d’accès\xA0:** FilMaNH le reprend de Bambu Studio ou d’OrcaSlicer si l’un des deux est configuré sur
  l’ordinateur. Sinon, il se trouve sur l’imprimante sous **Paramètres › WLAN**.
- **Mot de passe** (Prusa uniquement)\xA0: il se trouve sur l’imprimante sous **Paramètres › Réseau › PrusaLink**.
- **Prix d’achat\xA0:** facultatif. Il permet à FilMaNH de compter l’usure de l’imprimante dans les coûts.
- **Aucune imprimante trouvée\xA0?** Elle est peut-être sur un autre réseau, par exemple celui des appareils domotiques.
  Saisissez alors ce réseau, p.\xA0ex. \`192.168.2\`, ou directement l’adresse IP de l’imprimante.

S’il y a déjà des impressions sur la carte SD, vous décidez de ce qu’elles deviennent\xA0:

![Impressions sur la carte SD](images/03-setup-karte.png)

- **Commencer maintenant\xA0:** les anciennes impressions sont laissées de côté.
- **Ajouter les impressions antérieures à l’historique\xA0:** vous les voyez dans l’historique et sous Modèles. Rien
  n’est déduit des bobines, et elles ne comptent pas dans les statistiques.

Pour finir, FilMaNH demande le **Prix de l’électricité** et s’il doit **se lancer avec l’ordinateur**. Répondez de
préférence oui, il ne manquera ainsi aucune impression.

Pas le temps\xA0? **Configurer plus tard** saute toutes les étapes. Vous pourrez y revenir sous Réglages › Imprimantes.

## 3. Fonctionnement de FilMaNH

**Chaque bobine a un numéro**, #001, #002 et ainsi de suite, et une quantité restante. Quand elle est dans l’AMS ou
sur le support externe, elle est attribuée à cet emplacement. FilMaNH attribue lui-même les bobines Bambu avec RFID.
Pour toutes les autres, il demande une fois de quelle bobine il s’agit.

**La consommation est déduite après chaque impression.** FilMaNH lit dans le fichier d’impression combien chaque
emplacement a consommé et le retire de la bobine. La purge aux changements de couleur est comprise. Si vous annulez
une impression, seul compte ce qui a été consommé jusqu’à cette couche. Si l’imprimante n’indique pas de couche,
FilMaNH fait une estimation d’après la durée d’impression.

**Si l’ordinateur était éteint**, FilMaNH rattrape les impressions au prochain démarrage, de même après une mise en
veille. Quand quelque chose ne peut pas être établi avec certitude, il vous le demande, et un clic suffit.

**Non déduite\xA0?** S’il manque la bobine d’une impression ou si son issue n’est pas claire, une bannière rouge **Non
déduite** reste en haut de chaque page jusqu’à ce que vous ayez réglé la question. Vous recevez aussi une
notification.

**Peser rend le stock exact.** Vos pesées apprennent à FilMaNH de combien la consommation réelle s’écarte du calcul. À
partir de la deuxième pesée, il en tient compte pour chaque filament. La mention **env.** devant un poids signifie
qu’il est estimé.

Deux cas particuliers, pour les curieux\xA0:

- **Imprimante injoignable après le redémarrage\xA0:** FilMaNH calcule alors avec le début et la durée prévue. Si la fin
  est largement dépassée, il déduit l’impression. Si l’imprimante indique plus tard autre chose, il corrige.
- **Deux filaments du fichier dans le même emplacement\xA0:** l’imprimante saute le changement avec sa purge, FilMaNH ne
  la déduit donc pas non plus. Une tour de purge est imprimée quand même et compte.

## 4. Vue d’ensemble

![Vue d’ensemble](images/01-uebersicht.png)

Vous voyez ici d’un coup d’œil ce qui est en cours et ce qui vous attend.

**Imprimantes\xA0:** ce qui s’imprime figure en grand en haut, avec la progression, le temps restant, l’heure de fin et
les coûts estimés. Si quelque chose ne va pas, c’est indiqué juste en dessous\xA0: mauvais matériau, autre couleur ou
bobine insuffisante. Les anneaux sont vos bobines dans l’AMS, chacune dans sa couleur. Un anneau en pointillés
signifie\xA0: il y a du filament, mais FilMaNH ne sait pas de quelle bobine il s’agit. Cliquez sur une imprimante pour
l’ouvrir. L’ampoule allume et éteint la lumière, la caméra montre l’[image en direct](#image-en-direct).

**C’est réussi\xA0?** FilMaNH le demande après chaque impression terminée. Voir [Détails de
l’impression](#détails-de-limpression).

**Chiffres en bref** et **Imprimées récemment** mènent d’un clic aux bobines, aux statistiques et à l’historique.

**À faire** rassemble tout ce qui a besoin de vous, le plus urgent d’abord. Chaque entrée a son propre bouton\xA0:

- les impressions non déduites ou dont la [fin est inconnue](#fin-inconnue)
- les emplacements qui contiennent autre chose que ce qui est enregistré
  ([comparaison](#comparaison-avec-limprimante))
- les bobines à sécher, presque vides ou sans prix
- les bobines Bambu dont l’indication RFID s’écarte de 15 points de pourcentage ou plus du reste calculé
- la [maintenance](#maintenance) à faire
- dans les ventes\xA0: déclarations fiscales, factures fournisseurs à payer, relances, livraisons des 7 prochains jours,
  factures récurrentes et relances de suivi

### Personnaliser l’aperçu

![Personnaliser l’aperçu](images/01b-anpassen.png)

La vue d’ensemble est à vous. Faites un clic droit sur la page et choisissez **Personnaliser l’aperçu**, ou prenez le
bouton tout en bas.

- **Déplacer\xA0:** faites glisser une carte à sa nouvelle place, même dans l’autre colonne. Au clavier\xA0: sélectionnez la
  carte, puis utilisez les flèches.
- **Masquer\xA0:** cliquez sur le moins ou faites glisser la carte dans la barre du bas.
- **Ajouter\xA0:** cliquez sur la carte dans la barre. Vous y trouverez aussi **Plan d'impression**, **À imprimer**,
  **Presque vide**, **Coûts par mois** et **Factures en attente**. Les cartes qui n’ont rien à montrer n’apparaissent
  que lorsqu’il y a quelque chose à voir.
- **Alléger la barre latérale\xA0:** le moins à côté d’une page la masque. Ses données restent. **Vue d’ensemble** et
  **Réglages** sont toujours là.

**Terminé** met fin à la personnalisation, **Réinitialiser** rétablit la disposition d’origine. Elle ne vaut que pour
cet ordinateur.

### Jeu

![Jeu](images/90-spiel.png)

L’impression dure encore quatre heures\xA0? Dans la barre latérale, sous **Passe-temps**, un jeu vous attend\xA0: Lola,
Mandy et Rico apportent le filament à l’imprimante et protègent l’impression des souris de poussière, des mites et des
spaghettis. Il compte 18 niveaux dans trois ateliers et c’est encore une version alpha.

| Touche | Ce qui se passe |
|---|---|
| **Flèches** ou **WASD** | marcher, pousser les bobines |
| **Espace** | sauter, encore une fois en l’air pour un salto |
| **X** | saisir, bricoler, tirer |
| **1**, **2**, **3** | changer de personnage |
| **Échap**, **M** | pause, couper le son |

Une manette fonctionne aussi. Chaque niveau rapporte jusqu’à trois étoiles\xA0: pour l’objectif, pour quatre chutes de
filament sur cinq et pour le cadeau. À l’**Établi**, dans la salle des niveaux, vous échangez des chutes de filament
contre des améliorations.

Vos dernières impressions sont accrochées dans les cadres. Le jeu ne change rien aux bobines, à l’historique ni aux
imprimantes. Si vous n’en avez pas besoin, masquez-le sous [Personnaliser l’aperçu](#personnaliser-laperçu).

## 5. Bobines

![Bobines](images/05-spulen.png)

Votre étagère à filament, à l’écran. Les bobines ressemblent à celles de leur fabricant, et l’enroulement montre ce
qu’il en reste. Cliquez sur l’une d’elles\xA0: tout ce qui la concerne s’affiche à droite.

En haut, vous cherchez et filtrez. **Pleine** signifie ici que rien n’a encore été imprimé avec la bobine. À droite,
vous passez de **Grille** à **Liste** et choisissez entre deux aspects\xA0: **D’origine** montre les bobines comme chez
le fabricant, **Transparente** les rend toutes transparentes. Vous voyez ainsi ce qu’il reste même sur les bobines en
carton.

L’icône d’imprimante en haut imprime les étiquettes de toutes les bobines affichées. Si de nouvelles bobines n’en ont
pas encore, **Étiquettes manquantes** apparaît et imprime exactement celles-ci.

**En modifier plusieurs à la fois :** Cliquez sur la coche en haut, puis sur les bobines ; avec la touche Maj, des
rangées entières. Dans la barre du bas, vous changez le lieu de stockage, imprimez des étiquettes, les marquez comme
séchées ou les archivez. La boutique, la date d’achat et le prix se trouvent sous **Plus …**.

**À partir d’une liste :** **Importer …** dans le menu **…** en haut lit un fichier CSV : votre propre liste Excel ou
Numbers (à enregistrer là-bas au format CSV) ou l’export de Spoolman ou de Bambuddy. FilMaNH reconnaît les colonnes à
leur titre, et sous **Colonnes** vous les attribuez vous-même. Seul le filament ou le matériau est nécessaire. Si le
catalogue le connaît, il ajoute le code couleur, la densité et le poids de la bobine vide. L’aperçu montre le résultat.
Ce que vous avez déjà est laissé de côté, sauf si vous le cochez. Les bobines existantes ne changent pas. **Exporter en
CSV …** enregistre les bobines affichées.

### Nouvelle bobine

![Nouvelle bobine](images/04-neue-spule.png)

Tapez dans le champ de recherche ce qui est écrit sur la bobine, p.\xA0ex. «\xA0sunlu petg blanc\xA0». Les filaments que vous
avez déjà eus apparaissent en haut, et en dessous le **Catalogue** avec plus de 7\xA0000 références. Votre choix remplit
la couleur, le poids net et le poids à vide. Vos propres profils de filament de Bambu Studio et d’OrcaSlicer y
figurent aussi. Si le vôtre est introuvable, prenez **Sans catalogue** et saisissez-le vous-même.

Tout le reste est facultatif\xA0:

- **Prix\xA0:** il permet à FilMaNH de connaître le coût de vos impressions.
- **Quantité\xA0:** 3 crée trois bobines, chacune avec son propre numéro.
- **Reste actuel\xA0:** pour les bobines entamées. Laissé vide, il signifie pleine.
- **Bobine vide\xA0:** le poids à vide du catalogue. S’il est faux, saisissez le bon. FilMaNH le retient pour chaque
  nouvelle bobine de ce filament, aussi dans d’autres couleurs. Les bobines existantes restent telles quelles.
- **Numéro\xA0:** sans saisie, la bobine reçoit le prochain numéro jamais utilisé. Si vous avez votre propre système,
  saisissez-le vous-même. Vous pouvez réutiliser le numéro d’une bobine vide et archivée. Avec plusieurs bobines, le
  numéro saisi vaut pour la première, les autres prennent les prochains numéros libres.

Si une balance est branchée à l’ordinateur, le bouton à côté du champ reprend son poids. Pour **Reste actuel**,
FilMaNH soustrait aussitôt le poids à vide.

![Choisir une couleur](images/04c-farbe.png)

Sans catalogue, vous choisissez la **Couleur** parmi plus de 80 couleurs de filament, de **Mat** à **Galaxy** en
passant par **Soie**, ou vous la composez vous-même. **+** ajoute jusqu’à huit couleurs pour les filaments dégradés.

**Encore plus rapide\xA0: le code-barres ou un lien de boutique.** Les deux vont dans le champ de recherche.

- **EAN\xA0:** scannez ou tapez le code-barres de la bobine ou du carton. La première fois, vous choisissez le filament
  correspondant. Ensuite, FilMaNH le connaît et reprend aussi le prix et la boutique de la dernière fois.
- **Lien de boutique\xA0:** FilMaNH lit le nom, le prix et la boutique sur la page du produit et propose les filaments
  correspondants. Cela ne marche pas avec toutes les boutiques, certaines ne communiquent pas ces données.

![Lien de boutique](images/04b-shop-link.png)

Une fois la bobine créée, vous pouvez imprimer tout de suite son étiquette. Les bobines Bambu avec RFID n’ont pas
besoin d’être créées, il suffit de les charger.

### Détails de la bobine

![Bobine](images/06-spule.png)

À droite figurent le reste, le lieu, le prix et l’historique avec chaque mouvement. Un clic sur le lieu le modifie,
**Plus** montre les autres informations.

**Déduite de la mauvaise bobine\xA0?** Cliquez sur l’entrée dans l’historique. Vous y annulez les pesées et les
corrections avec **Annuler**, et les impressions dans l’impression elle-même avec **Annuler la déduction**.

**Finir les restes** apparaît quand la bobine est presque vide ou passe sous 30\xA0%. Vous y trouvez des modèles
unicolores du même matériau que vous avez déjà imprimés et pour lesquels le reste suffit encore.

![Menu d’une bobine](images/07-spule-mehr.png)

Le menu **…** contient les autres actions. Certaines ont plus d’effet qu’on ne le pense\xA0:

- **Modifier\xA0:** la marque, la désignation, le matériau et la couleur valent pour toutes les bobines de ce filament,
  tout comme la **Note** en étoiles. Le prix, le lieu de stockage et le numéro ne valent que pour celle-ci. Si vous
  changez le numéro, il faut une nouvelle étiquette à la bobine, qui figure de nouveau sous **Étiquettes manquantes**.
- **Ajouter une photo\xA0:** montre la vraie couleur, là aussi pour toutes les bobines de ce filament.
- **Archiver\xA0:** pour les bobines vides. L’historique et les coûts sont conservés. **Désarchiver** la fait revenir. Si
  une autre bobine porte entre-temps son numéro, elle en reçoit un nouveau.
- **Supprimer** retire définitivement une bobine, par exemple une bobine créée par erreur. Ce n’est possible que tant
  qu’aucune impression de l’historique n’en a été déduite.

**Prix saisi après coup\xA0?** FilMaNH recalcule alors le coût des impressions déjà déduites. Si vous modifiez un prix
existant, ce coût ne change pas, sauf si vous cochez **Recalculer le coût des impressions passées avec le nouveau
prix**.

### Peser

![Peser](images/08-wiegen.png)

Pesez le filament avec sa bobine et saisissez le poids. FilMaNH soustrait le poids à vide et reprend le reste. Si
celui-ci s’écarte nettement du calcul, il vous le signale. Il manque alors peut-être une impression, ou le poids à
vide n’est pas le bon.

Si aucun poids à vide n’est connu, saisissez-le d’abord sous **Modifier**, à **Bobine vide**. Si vous le corrigez plus
tard, FilMaNH recalcule tout depuis la dernière pesée.

**Avec une balance USB** (p.\xA0ex. Dymo M5), le poids apparaît tout seul dans le champ. **Appliquer** fonctionne dès que
la balance est stable. Vous pouvez quand même taper la valeur. Il n’y a rien à configurer, et peu importe que la
balance affiche des grammes ou des onces. Les balances Dymo s’éteignent au bout de 3 minutes, il suffit alors
d’appuyer sur leur bouton. Sous Windows, cela n’a pas encore été vérifié avec une vraie balance.

**Sans balance**, **Corriger le reste** dans le menu **…** fixe directement le reste.

### Étiquettes

![Étiquettes](images/09-etiketten.png)

L’étiquette porte le numéro, la couleur, la marque et la désignation, avec un code QR. Scannez-le, et la bobine
s’ouvre. **Ouverte** reste vide pour les nouvelles bobines, à remplir à la main. Sous **Sur l’étiquette**, vous
ajoutez d’autres informations, comme la température d’impression, le lieu de stockage ou le **Reste** actuel.

Sous **Imprimer via**, vous choisissez l’imprimante\xA0:

- **Brother QL via USB** (sur Mac, p.\xA0ex. QL-570)\xA0: FilMaNH imprime sans pilote et reconnaît le rouleau chargé. Si le
  format ne correspond pas, il le dit au lieu de mal imprimer.
- **Toute autre imprimante** connue de votre ordinateur\xA0: les imprimantes d’étiquettes de Brother, Dymo, Niimbot,
  Phomemo, Zebra ou Rollo comme l’imprimante de bureau avec des planches d’étiquettes.
- **Dialogue d’impression du système…** sert par exemple à enregistrer un PDF. Laissez-y l’échelle à 100\xA0%.

![Planches d’étiquettes](images/09b-etiketten-bogen.png)

Sous **Gabarit**, vous trouvez les rouleaux d’étiquettes et les planches d’Avery Zweckform, Herma et Avery (US Letter)
avec leur référence. Si aucun ne convient, créez le vôtre avec **Format personnalisé…**. Si une planche est déjà
entamée, **Commencer à l’étiquette** permet de la finir. Avant la première planche, faites un essai sur papier
ordinaire avec **Imprimer les contours**. L’aperçu montre exactement ce qui sortira de l’imprimante.

**Étiquette NFC\xA0:** il suffit alors d’approcher le téléphone de la bobine. Vous écrivez ces étiquettes avec les apps
mobiles et avec la station munie d’un lecteur NFC. Pour d’autres apps NFC, **Étiquette NFC** dans le menu **…**
affiche le contenu sous forme de code QR, au format ouvert OpenSpool. **Afficher juste après l’ajout** ouvre la
fenêtre après chaque nouvelle bobine.

Les bobines avec puce d’usine au format ouvert OpenPrintTag, p. ex. Prusament, s’ajoutent avec le téléphone\xA0:
approchez-le de la puce et touchez **Créer une bobine**.

### Humidité

Le filament ouvert prend l’humidité. FilMaNH vous rappelle de le sécher\xA0:

| Matériau | Rappel après |
|---|---|
| PETG, PCTG, PET | 30 jours |
| TPU, TPE | 14 jours |
| PA, PPA, PC, PVA, BVOH | 7 jours |

Le temps compte à partir de l’ouverture ou du dernier séchage. Si la bobine est dans un AMS à moins de 20\xA0%
d’humidité, le rappel n’apparaît pas. **Séchée** remet le compteur à zéro.

## 6. Imprimantes

![Imprimante](images/10-drucker.png)

Chaque imprimante a sa propre page, que vous ouvrez dans la barre latérale. Pendant une impression, vous voyez la
pièce grandir en 3D, dans les couleurs de vos bobines. La couche en cours rougeoie. Le reste apparaît au-dessus sous
forme d’hologramme bleu. Si l’impression se termine pendant que vous regardez, elle se reconstruit encore une fois en
accéléré.

La caméra tourne d’elle-même et s’approche de temps en temps de la buse. Faites glisser pour tourner le modèle,
utilisez la molette pour zoomer, double-cliquez pour rétablir la vue. Si votre ordinateur est trop lent, FilMaNH
affiche une vue plus simple.

En dessous figurent les filaments de l’impression avec leurs bobines. Si une autre bobine est en place, cliquez dessus
et choisissez la bonne.

![Température](images/10e-temperatur.png)

**Température** montre la buse, le plateau et l’enceinte depuis le début de l’impression, sur les H2D et H2C les deux
buses. Passez la souris sur une courbe pour voir la valeur et l’heure. Ce que l’imprimante ne communique pas n’apparaît
pas. Après l’impression, l’affichage reste jusqu’à ce que tout ait refroidi.

**Le temps restant est le plus souvent plus juste que sur l’imprimante.** Vos impressions apprennent à FilMaNH combien
de temps dure la préparation, et dès 10\xA0%, il remarque si l’impression avance plus vite ou plus lentement que prévu.
La mention **ajusté** apparaît alors. Passez la souris dessus pour voir la valeur de l’imprimante. Cela commence après
trois impressions par imprimante, et seulement si c’est vraiment plus précis.

**Au démarrage, FilMaNH vérifie l’impression** et vous avertit dans ces cas\xA0:

- **Matériau ou couleur différents** du fichier d’impression. **Attribuer une bobine** corrige l’emplacement,
  **Ignorer** masque l’avertissement pour cette impression.
- **Bobine insuffisante.** Vous apprenez à quelle heure elle sera vide et s’il y a une bobine de réserve dans l’AMS.
- **Filament abrasif sur une buse tendre.** La fibre de carbone, la fibre de verre et les filaments phosphorescents
  usent l’acier inoxydable et le laiton, une buse trempée est préférable.

![AMS](images/11-drucker-ams.png)

Plus bas, vous voyez l’imprimante et l’AMS avec vos bobines, ainsi que l’humidité, la température et un séchage en
cours. Cliquez sur un emplacement pour [attribuer une bobine](#attribuer-une-bobine), ou faites-la glisser depuis
**Bobines sur l’étagère**. Viennent ensuite l’humidité des 7 derniers jours, la bobine externe, la
[maintenance](#maintenance) et les dernières impressions.

**Pas de connexion ?** FilMaNH cherche lui-même la cause et vous dit en haut de la page quoi faire : imprimante éteinte,
mauvais réseau, code d’accès incorrect ou fichiers d’impression bloqués. Vous saisissez un nouveau code directement à
cet endroit.

Certaines imprimantes ont leurs particularités\xA0:

- **H2D et H2C** ont deux supports externes, à gauche et à droite. Un support vide n’est pas affiché.
- **H3C\xA0:** l’AMS 3H montre neuf emplacements, les entrées externes s’appellent **externe 1** à **externe 9**.
- **P3C** avec l’AMS 3P (sept emplacements) est prise en charge, mais pas encore vérifiée sur un vrai appareil.
- **Buses de tailles différentes\xA0:** la taille figure à l’emplacement, p.\xA0ex. «\xA07 · ⌀ 0,6\xA0». Sur la H3C, cela n’a pas
  encore été vérifié avec des buses mixtes.

### Image en direct

![Direct](images/10c-live.png)

**Direct**, en haut à droite, montre ce que voit la caméra. X1, H2D, H2S, H2C et P2S envoient une vidéo, A1, A1 mini,
P1P et P1S des images fixes. Pour la vidéo, **LAN Mode Liveview** doit être activé sur l’imprimante. Cette option est
souvent désactivée d’usine, FilMaNH vous le signale alors.

Un clic sur l’image la détache\xA0: elle continue dans une petite fenêtre à part pendant que vous faites autre chose.
Placez-la où vous voulez. Un clic dessus ouvre son menu avec **Toujours au premier plan** et **Fermer**. En bas de la
fenêtre figurent le temps restant, la couche et le temps jusqu’au prochain changement de couleur, chacun pouvant être
masqué séparément. **Revenir dans l’application** ramène l’image.

### Caméras

![Caméras](images/10f-kameras.png)

**Caméras**, dans la barre latérale, montre toutes les imprimantes à la fois. Un clic sur une image ouvre l’imprimante,
**Plein écran** occupe tout l’écran. L’entrée apparaît à partir de deux caméras\xA0; avant cela, vous ouvrez la page sous
Réglages › **Imprimantes**. Les caméras ne tournent que pendant que vous regardez.

Avec **+**, vous ajoutez votre propre caméra réseau. Son adresse figure dans le mode d’emploi ou l’app de la caméra\xA0:
\`rtsp://\` pour la vidéo (H.264), \`http://\` pour les images (MJPEG ou JPEG). Cela n’a pas encore été vérifié avec une
vraie caméra.

### Lumière et stockage

**Lumière** allume et éteint l’éclairage intérieur, si l’imprimante en a un.

**Stockage** montre ce qui se trouve sur la carte SD ou dans l’imprimante\xA0: enregistrements de la caméra, timelapses
et fichiers d’impression. **Supprimer…** libère de la place, pour toute une catégorie ou pour certains fichiers.
FilMaNH demande d’abord votre accord et ne supprime que si l’imprimante est connectée et n’imprime pas. Il ne touche
jamais aux fichiers système ni aux journaux. Il sauvegarde d’abord sur l’ordinateur les timelapses de vos impressions,
et aussi les fichiers d’impression si **Conserver les fichiers d’impression** est activé. Si la limite de stockage est
atteinte, il supprime sans sauvegarder. **sauvegardé dans FilMaNH** signifie que le fichier est déjà chez vous.

FilMaNH ne commande rien d’autre sur l’imprimante, sauf la caméra, qu’il allume sur certaines marques pour l’image en
direct. Il ne lance aucune impression et ne change aucune température.

### Snapmaker U1

![Snapmaker U1](images/10d-u1.png)

La U1 fonctionne avec le firmware d’origine et avec le firmware Extended. FilMaNH la trouve sur le réseau, sinon son
adresse IP suffit. Elle n’a pas besoin de code d’accès. FilMaNH ne demande la **Clé API** que si «\xA0Require Login\xA0» est
activé dans le firmware Extended. La connexion passe par le port 80 ou 7125.

- **Têtes\xA0:** les quatre têtes s’appellent **T1** à **T4**, chacune avec sa bobine. FilMaNH crée lui-même les bobines
  Snapmaker à puce quand vous les chargez.
- **Déduire\xA0:** chaque filament est retiré de la bobine de la tête qui l’a imprimé. Si la U1 continue avec une autre
  tête parce qu’une bobine est vide (Auto-Refill), FilMaNH répartit la consommation entre les deux.
- **Les impressions faites pendant que FilMaNH était fermé** viennent de l’historique de la U1. Celles qui sont
  terminées sont déduites, celles qui ont été annulées figurent sous [Fin inconnue](#fin-inconnue).
- **Direct\xA0:** fluide avec le firmware Extended, à 25 images par seconde, et environ une image par seconde avec le
  firmware d’origine.
- **Timelapse\xA0:** FilMaNH ne récupère pas ceux de la U1.

**Avec Spoolman\xA0:** si votre U1 indique ses bobines à Spoolman (firmware Extended), FilMaNH les reprend tête par tête.
Il crée celles qu’il ne connaît pas encore. Si FilMaNH est lui-même connecté au même Spoolman, la consommation n’est
quand même comptée qu’une fois. Les étiquettes NFC que vous attribuez dans FilMaNH figurent alors aussi dans Spoolman,
là où le firmware Extended les cherche. La configuration de la connexion est expliquée sous [Spoolman](#spoolman).

### Autres imprimantes (expérimental)

FilMaNH lit aussi les imprimantes Klipper, Creality, Prusa, Anycubic, Elegoo et Flashforge. Ces connexions sont
construites d’après les sources de projets ouverts et vérifiées dans un simulateur, mais elles n’ont encore été
essayées sur aucun appareil réel. Vous avez une de ces imprimantes\xA0? Un court
[retour](https://github.com/NikolausH76/FilMaNH/issues) nous aide beaucoup.

**Ce qu’il vous faut\xA0:**

| Marque | Modèles | À activer sur l’imprimante | FilMaNH demande |
|---|---|---|---|
| Klipper | toutes celles avec Moonraker, p.\xA0ex. Qidi, Sovol, Voron, Elegoo Neptune 4 | rien | clé API, si une connexion est exigée |
| Creality | familles K1 et K2, Hi, Ender-3 V3, K3 | rien | rien |
| Prusa | MK3.5, MK3.9, MK4/MK4S, MINI, XL, CORE One | rien | mot de passe sous **Paramètres › Réseau › PrusaLink** |
| Anycubic | Kobra 3, Kobra 4, Kobra S1, Kobra X | **Mode LAN** | rien |
| Elegoo | Centauri Carbon | rien | rien |
| Elegoo | Centauri Carbon 2 | **Mode LAN** | code d’accès, s’il y en a un |
| Flashforge | Adventurer 5M et 5M Pro, AD5X, Creator 5 et 5 Pro, Guider 4 | le plus souvent **Mode LAN** | code d’accès («\xA0Check Code\xA0», 8 caractères) |

**Attention avec le mode LAN\xA0:** tant qu’il est activé, l’app du fabricant et l’impression via son cloud ne
fonctionnent pas. Avec un firmware récent, Anycubic retire en plus l’imprimante de votre compte, et elle en reste
absente quand vous désactivez le mode. Vous le trouvez sur l’imprimante sous **Paramètres › Réseau › Mode LAN**, chez
Flashforge dans les paramètres réseau. Le Check Code s’y trouve aussi.

**Ce que vous obtenez** (sans système de changement, l’emplacement s’appelle **externe**)\xA0:

| Marque | Emplacements | Consommation | Lumière | Direct |
|---|---|---|---|---|
| Klipper | **Têtes**, **MMU** (Happy Hare), **AFC**, **QIDI Box** | du fichier d’impression | si une sortie porte un nom de lumière, p.\xA0ex. \`caselight\` | première caméra de Moonraker |
| Creality | CFS avec **A** à **D** | de la liste de fichiers de l’imprimante | si l’imprimante en signale une | ancien firmware seulement, images fixes |
| Prusa | **MMU**, pour la XL **Têtes** | du fichier d’impression | non | non |
| Anycubic | **ACE** avec **Slot 1** à **4** | de l’imprimante, souvent seulement après la fin | Kobra S1 seulement | oui, après quelques secondes |
| Elegoo | **Canvas** avec **Slot 1** à **4** | peu après la fin | oui | oui |
| Flashforge | AD5X\xA0: **IFS** avec **Slot 1** à **4**, Creator 5\xA0: **Têtes** | de l’imprimante | 5M Pro et Creator 5 | si une caméra est présente |

Bon à savoir\xA0:

- **Les impressions annulées** sont estimées si l’imprimante n’indique pas de couche\xA0: d’après la progression chez
  Creality et Flashforge, d’après la durée d’impression chez Prusa.
- **La saisie à la main** de la consommation est nécessaire chez Elegoo pour les fichiers d’une clé USB, et sur la
  Creator 5 quand plusieurs bobines sont possibles. Celle-ci n’indique que le total.
- **Si FilMaNH était fermé,** il rattrape les impressions dans l’historique de l’imprimante chez Klipper, Creality et
  Elegoo. Prusa, Anycubic et Flashforge n’en tiennent pas. Une impression annulée sur la Centauri Carbon 2 figure
  ensuite sous [Fin inconnue](#fin-inconnue).
- **Caméra\xA0:** si elle est éteinte chez Anycubic, Elegoo ou Flashforge, FilMaNH l’allume pour l’image en direct, puis
  l’éteint. L’Anycubic allume alors aussi sa lumière. Si l’image n’apparaît pas chez Elegoo, fermez les autres
  programmes qui l’affichent. L’imprimante n’accepte que peu de spectateurs.
- **Stockage** montre et supprime les fichiers d’impression chez toutes les marques sauf Flashforge, jamais pendant
  une impression.
- **Spoolman** sur une imprimante Klipper fonctionne comme avec la [U1](#snapmaker-u1).
- La Kobra 2 et les imprimantes Anycubic plus anciennes ne fonctionnent pas.

### Attribuer une bobine

![Attribuer une bobine](images/12-zuordnen.png)

Cliquez sur un emplacement, et FilMaNH demande\xA0: **Quelle bobine est dans cet emplacement\xA0?** Les bobines qui
conviennent sont en haut, puis viennent les bobines libres et enfin celles des autres emplacements. Si vous choisissez
l’une de ces dernières, elle déménage ici. **L’emplacement est vide** supprime l’attribution.

Si FilMaNH ne connaît pas encore la bobine, **Nouvelle bobine…** la crée et l’attribue aussitôt. Cela marche aussi
pendant une impression.

### Comparaison avec l’imprimante

![Comparaison](images/11b-abgleich.png)

Les imprimantes Bambu indiquent ce qui est réglé dans leurs emplacements. Si cela ne correspond pas à vos bobines,
FilMaNH pose la question. Les boutons sont déjà les réponses\xA0:

- **Quelle bobine est dedans\xA0?** Le matériau, la couleur ou la puce RFID diffèrent de la bobine attribuée, ou aucune
  n’est encore attribuée. Cliquez sur **C’est #…** ou cherchez la bonne avec **Autre bobine…**.
- **… est vide. … retirée\xA0?** L’imprimante ne voit plus de filament. **Oui, retirée** supprime l’attribution,
  **Toujours dedans** la conserve, p.\xA0ex. si seul le filament a été déchargé.

Pour les bobines sans puce Bambu, l’imprimante ne peut pas voir la couleur. Elle indique alors seulement ce qui a été
réglé sur l’imprimante ou dans le slicer. Votre réponse vaut jusqu’à ce qu’elle signale autre chose.

### Maintenance

![Maintenance](images/10b-wartung.png)

La page de l’imprimante contient son plan de maintenance. FilMaNH compte les heures d’impression et vous prévient
quand quelque chose est à faire. Au départ, il propose selon le modèle\xA0:

| Tâche | Intervalle |
|---|---|
| Vérifier la buse, nettoyer le hotend | toutes les 200 heures d’impression |
| Nettoyer et huiler les guides, lubrifier les vis de l’axe Z | tous les 3 mois |
| Vérifier la tension des courroies | tous les 6 mois |
| Nettoyer les tiges en carbone (X1 et P1) | tous les 30 jours |
| Vérifier le filtre à air (imprimantes fermées) | tous les 6 mois |

**Fait** relance le décompte. **Changer** adapte une tâche ou la supprime, **Ajouter une tâche** en crée une nouvelle.

## 7. Vérifier un fichier d’impression

![Vérifier un fichier d’impression](images/13-druckdatei.png)

Le filament suffit-il\xA0? Réglez la question avant d’imprimer\xA0: dans Bambu Studio ou OrcaSlicer, exportez le plateau
tranché en \`.gcode.3mf\` et faites glisser le fichier sur la fenêtre de FilMaNH. Ou cliquez sur **Vérifier un fichier
d’impression**.

FilMaNH vous montre quelles bobines suffisent, ce que l’impression coûte à peu près et combien de temps elle dure. Si,
d’expérience, les impressions de cette imprimante durent plus ou moins longtemps que ne le dit le slicer, la durée
attendue s’affiche avant la sienne.

La mention **suffisent ensemble** signifie qu’aucune bobine ne suffit seule, mais que deux bobines identiques
suffisent l’une après l’autre. Si le fichier contient plusieurs plateaux, choisissez-en un en haut. **Prix de vente**
calcule ce que vous pourriez demander pour la pièce, voir [Projets](#10-projets). **Planifier …** ajoute l’impression
au plan d’impression.

## 8. Plan d’impression

![Plan d’impression](images/57-druckplan.png)

Le plan d’impression répartit vos impressions sur les imprimantes et vous dit ce qui vient ensuite. FilMaNH ne fait
que planifier. Vous lancez les impressions comme avant, dans le slicer ou sur l’imprimante.

**Planifier une impression\xA0:** faites glisser le fichier tranché (\`.gcode.3mf\`) sur la page ou cliquez sur **Planifier
une impression …**.

![Planifier une impression](images/58-einplanen.png)

Indiquez à FilMaNH combien de fois, pour quand, pour quelle commande et si l’impression **peut tourner la nuit**. Vous
voyez aussitôt sur quelle imprimante et à quel moment elle passerait, si elle serait prête à temps et si le filament
suffit. Si vous n’avez pas encore de fichier, **Seulement noter** l’enregistre sous un simple nom.

**Sur la page**, vous trouvez\xA0:

- **À suivre\xA0:** pour chaque imprimante, la prochaine impression et si son filament est déjà chargé. **Ouvrir**
  l’ouvre dans le slicer.
- **Chronologie\xA0:** une ligne par imprimante. Faites glisser une impression à une autre place ou sur une autre
  imprimante adaptée. Elle y reste jusqu’à ce que vous fassiez un clic droit dessus et choisissiez **Planifier
  automatiquement**. **Liste** montre la même chose par jour.
- **Filament pour le plan\xA0:** ce qu’il faut pour toutes les impressions réunies, et si cela suffit.
- **Pas encore planifié\xA0:** tout ce que vous avez noté. **Choisir un fichier…** ajoute le fichier d’impression,
  **Planifier** lui donne un horaire.

Un clic droit sur une impression propose tout le reste, p.\xA0ex. **Modifier…**, **Marquer comme imprimé** et **Retirer
du plan**.

**La répartition\xA0:** un fichier ne va que sur les imprimantes du modèle pour lequel il a été tranché. Les impressions
avec une date passent d’abord. Aucune ne commence pendant les heures de repos, mais une longue impression peut s’y
prolonger. Ensuite compte où le filament est déjà chargé et où l’imprimante reste le moins longtemps à l’arrêt. En cas
de retard, FilMaNH recalcule. Les heures de repos et le temps de changement se règlent sous [Réglages ›
Imprimantes](#imprimantes).

**Tout se coche seul\xA0:** quand vous lancez une impression planifiée, FilMaNH la reconnaît et la retire du plan dès
qu’elle est terminée. Si elle est annulée, il la replanifie. La notification à la fin d’une impression vous annonce
déjà la suivante.

## 9. Historique

![Historique](images/14-verlauf.png)

Toutes les impressions, jour par jour, avec leur consommation et leur coût. Cliquez sur l’image pour voir l’impression
en 3D, ou sur la ligne pour tous les détails. En haut, vous filtrez par période, résultat, imprimante et matériau.
**CSV** exporte la liste pour Excel et les autres tableurs.

**Supprimer\xA0:** cochez les impressions, puis **Supprimer** et **Oui, supprimer**. Le fichier d’impression, les photos
et le timelapse partent avec. La consommation reste déduite des bobines.

### Détails de l’impression

![Impression](images/15-druck.png)

**Images.** La grande photo est la dernière image du timelapse. Il faut pour cela que **Timelapse** ait été activé à
l’envoi de l’impression. Certaines imprimantes comme la P2S filment aussi sans timelapse, FilMaNH en prend alors la
dernière image. Vous faites glisser vos propres photos dans la fenêtre ou les ajoutez avec **+**. **3D** montre le
modèle dans les couleurs de vos bobines.

**Timelapse.** Vous pouvez le lire et le garder avec **Enregistrer…**, sur Mac directement dans un format que
QuickTime sait lire. S’il manque encore, **Chercher le timelapse** le récupère sur l’imprimante.

**Filament et coûts.** Vous voyez pour chaque bobine la quantité, les déchets de purge et le coût, réparti entre
matériau, électricité et machine. La mention **Prix manquant** signifie qu’une bobine n’a pas de prix. Le lien à côté
y mène.

**C’est réussi\xA0?** FilMaNH le demande après chaque impression terminée\xA0: sur la vue d’ensemble, sur la page de
l’imprimante et sur le téléphone. **Rebut** la compte comme impression ratée dans les statistiques\xA0; sans réponse, elle
est considérée comme réussie. La question disparaît avec l’impression suivante, au plus tard après un jour. Vous pouvez
la désactiver sous [Suivi](#suivi).

**Ce que vous pouvez faire d’autre\xA0:**

- **Ouvrir dans le slicer** ouvre le fichier d’impression conservé. Si le modèle vient de MakerWorld, **MakerWorld** y
  mène.
- **Projet** rattache l’impression à un [projet](#10-projets), **Prix de vente** en calcule le prix.
- **Marquer comme rebut** (menu **…**)\xA0: la pièce est inutilisable et compte comme impression ratée dans les
  statistiques.
- **Annuler la déduction** (menu **…**) rend la consommation aux bobines. Ensuite, FilMaNH ne déduit de nouveau que
  lorsque vous cliquez sur **Déduire**.

#### Quand quelque chose ne va pas

**Non déduite – choisissez une bobine.** FilMaNH ne sait pas de quelle bobine retirer la consommation. Soit aucune
n’était enregistrée dans l’emplacement, soit elle n’y est arrivée qu’après l’impression. Choisissez la bonne et
cliquez sur **Déduire**.

**Déduite de la mauvaise bobine.** Dans le menu **…**, **Annuler la déduction**, choisissez la bonne bobine, puis
**Déduire**. Cela peut arriver avec des imprimantes plus anciennes comme la P1S et l’A1 mini. Elles n’indiquent qu’au
démarrage depuis quel emplacement elles impriment. Si FilMaNH ne tournait pas encore à ce moment-là, il prend la
bobine enregistrée de même matériau et de même couleur.

**Fichier d’impression indisponible.** Avec **Saisir la consommation…**, vous indiquez vous-même la bobine et les
grammes. Inutile d’attendre : le bouton est déjà là pendant que FilMaNH cherche encore, jusqu’à 15 minutes après
l’impression. Pour les bobines Bambu, FilMaNH propose une quantité d’après l’indication RFID, mais elle est
approximative. **Rechercher le fichier d’impression** dans le menu **…** fait un nouvel essai. Si la même impression a
déjà eu lieu, FilMaNH reprend ses données et déduit tout seul. Le nom, le nombre de couches et la durée doivent
correspondre.

**Le fichier d’impression manque à chaque fois.** L’imprimante n’enregistre peut-être pas les fichiers envoyés sur la
clé USB ou la carte. Sur la X1, la P2S et la série H2, c’est une option de Bambu Studio : **Imprimante › Options
d’impression › Stocker les fichiers envoyés sur un support externe**. Si elle est désactivée, la page de l’imprimante
le signale.

**La bobine s’est vidée.** Si l’imprimante la signale comme épuisée, FilMaNH la met à 0 g et la retire de
l’emplacement. Il déduit le reste de l’impression de la suivante\xA0: la bobine de réserve dans l’AMS ou celle que vous
chargez et attribuez. Si la bobine vide affiche encore un reste, utilisez **Mettre le reste à 0**.

**Bobine changée pendant l’impression.** Le filament apparaît alors en sections, chaque bobine avec ses couches.
Chaque section est déduite séparément.

**Objets ignorés.** La quantité totale du fichier d’impression est quand même déduite. Une pesée, et le stock est de
nouveau juste.

**L’impression s’est interrompue.** La raison figure en haut, et toutes les erreurs de l’imprimante sous **Messages de
l’imprimante**.

### Fin inconnue

![Fin inconnue](images/16-druck-offen.png)

Parfois, FilMaNH ne sait pas comment une impression s’est terminée, par exemple parce que l’ordinateur était éteint.
Il vous le demande alors\xA0: **Impression terminée** ou **Annulée…** avec la couche. Ensuite, la consommation est
déduite. S’il n’a trouvé l’impression que sous forme de fichier sur la carte SD, il y a aussi **Non imprimé**.

Pour que cela arrive rarement, laissez FilMaNH tourner en arrière-plan. Avec les imprimantes Bambu, il ne retrouve les
impressions faites entièrement sans lui que par la carte SD ou la clé USB de l’imprimante. S’il n’y a ni l’une ni
l’autre, la page de l’imprimante le signale.

## 10. Projets

![Projets](images/17a-projekte.png)

Un projet réunit des impressions qui vont ensemble, par exemple toutes les pièces d’une lampe. Vous voyez le filament,
le temps et les coûts d’un coup d’œil et obtenez en plus un prix de vente.

**Nouveau projet** en crée un. Ajoutez des impressions avec **Ajouter des impressions**, ou choisissez le projet dans
l’impression elle-même.

![Projet](images/17b-projekt.png)

**Pièces achetées** regroupe tout ce qui ne sort pas de l’imprimante\xA0: ruban LED, vis, envoi. Avec **Ajouter une pièce
achetée**, vous saisissez le nom, la quantité et le prix unitaire. Faites glisser sur la ligne les photos de la pièce
ou du ticket. **Coûts totaux** additionne les impressions et les pièces achetées.

**Le prix de vente** se calcule ainsi\xA0:

1. les coûts d’impression\xA0: matériau, électricité et machine
2. plus votre **Temps de travail** multiplié par le taux horaire
3. plus la **Majoration pour impressions ratées**. Si le projet contient déjà des impressions ratées, leur coût est
   compris et la majoration diminue d’autant.
4. plus la **Marge**, votre bénéfice

Les pièces achetées s’ajoutent sans majoration pour impressions ratées. Elles ne reçoivent la marge que si la case est
cochée. Pour l’envoi, par exemple, vous la laissez vide. Le taux horaire et les valeurs par défaut se trouvent sous
[Réglages › Coûts](#coûts). Vous pouvez changer la marge pour chaque projet.

**Pour continuer\xA0:** **Devis** et **Facture** créent un brouillon avec ce prix, **Enregistrer comme article …** en
fait un [article](#articles). **Imprimer…** sort un récapitulatif au format A4, **CSV** exporte les impressions.

**Terminé\xA0?** **Clôturer** met le projet de côté, **Rouvrir** le fait revenir. **Supprimer le projet** ne retire que
le projet et ses photos. Les impressions restent.

## 11. Modèles

![Modèles](images/17-modelle.png)

Votre catalogue\xA0: tous les modèles d’impression de votre disque au même endroit, en images. Pour les fichiers
tranchés, vous voyez tout de suite la durée d’impression et si le filament suffit. Ce que vous avez déjà imprimé y
figure aussi.

**Ajouter des modèles\xA0:** faites glisser des dossiers ou des fichiers dans la fenêtre ou cliquez sur **Ajouter …**.
FilMaNH lit les formats 3MF, STL, STEP et OBJ. **Les fichiers restent où ils sont.** FilMaNH n’y déplace et n’y
supprime rien de lui-même.

- **Reprendre les sous-dossiers comme collections** fait de chaque sous-dossier une collection.
- **Ajouter automatiquement les nouveaux fichiers du dossier** vérifie au démarrage, puis toutes les dix minutes. Pour
  vérifier tout de suite, prenez **Analyser maintenant** en bas, sous **Dossiers**, dans le menu **…**. **Retirer du
  catalogue** n’y supprime que l’entrée, le dossier lui-même reste.
- Les fichiers qui se trouvent seulement dans iCloud ou OneDrive figurent dans le catalogue, mais ne sont pas
  téléchargés. Leur image apparaît dès qu’ils sont sur l’ordinateur.

**Trouver\xA0:** les filtres comme **Favoris**, **À imprimer**, **Jamais imprimé** et **Assez de filament** sont en haut,
et vos **Collections** au-dessus. Un clic droit sur un modèle permet de le marquer, de le mettre dans une collection,
de le planifier ou de le masquer. **Sélectionner plusieurs** le fait pour un grand nombre à la fois.

![Modèle](images/18-modell.png)

**Ouvrir un modèle\xA0:** à gauche, vous trouvez l’image, les mots-clés, la remarque et la provenance, par exemple le
lien vers la page d’origine. À droite figurent vos impressions de ce modèle, avec leur coût et leur durée.

- **Imprimer** montre chaque fichier tranché. **Planifier …** le met dans le [plan d’impression](#8-plan-dimpression),
  **Ouvrir dans le slicer** l’ouvre. Les fichiers non tranchés n’ont encore ni durée ni coût.
- **Fichiers** accueille d’autres fichiers, p.\xA0ex. le projet du slicer. FilMaNH garde une copie de ceux que vous
  joignez. Il propose aussi de **Joindre** ce que vous avez ouvert en dernier dans le slicer.
- Dans le menu **…**, **Fusionner avec un autre modèle** réunit deux versions. **Détacher** retire une impression qui
  n’a rien à y faire.

Sur la station et dans les apps mobiles, vous parcourez le catalogue, marquez des modèles et les planifiez. L’ajout et
le classement se font sur l’ordinateur.

### Réparer des modèles défectueux

![Réparer un modèle](images/18b-reparieren.png)

Certains modèles trouvés en ligne ont des trous ou d’autres erreurs. FilMaNH vérifie les fichiers STL et 3MF et montre
dans le catalogue ce qui gênerait le slicer, p.\xA0ex. **3 trous**. Le filtre **Défectueux** les affiche tous. Vous
pouvez ignorer la mention **petites erreurs, imprimable**.

1. Ouvrez le modèle et cliquez sur **Réparer …** à côté du fichier.
2. Comparez avant et après. Faites glisser pour tourner les deux vues, la molette zoome.
3. **Enregistrer** place un nouveau fichier à côté de l’original, p.\xA0ex. «\xA0Canard de bain réparé.stl\xA0». L’original
   reste tel quel.

S’il manque beaucoup, p.\xA0ex. l’arrière d’un scan 3D, FilMaNH estime la surface et l’affiche en orange. Regardez alors
bien le résultat.

Les projets 3MF gardent leurs plateaux, leur peinture et leurs réglages. Seuls les projets PrusaSlicer deviennent un
STL. La réparation se fait sur votre ordinateur, rien n’est envoyé.

### Modèles en double

![Modèles en double](images/18c-doppelte.png)

Si le même modèle se trouve plusieurs fois sur le disque, le filtre **En double** apparaît dans le catalogue. Un clic
montre ce qui est en double :

- **Même fichier** : le contenu est exactement identique. **Mettre à la corbeille …** retire le fichier en trop après
  confirmation. Juste avant, FilMaNH compare encore une fois les deux, et un fichier reste toujours.
- **Même forme** : le même modèle figure deux fois dans le catalogue, p. ex. en STL et en 3MF. **Fusionner …** en fait
  une seule entrée, les deux fichiers restent. **Garder séparés** masque l’indication.

## 12. Statistiques

![Statistiques](images/19-auswertung.png)

Où part le filament, et combien coûte-t-il\xA0? En haut, vous choisissez l’imprimante et la période. Si vous cliquez sur
un mois sous **Coûts par mois**, toute la page ne montre plus que lui. **Retour** permet d’en sortir.

- **Indicateurs** compare avec la période précédente. **Rebut** désigne les impressions annulées après la première
  couche ou que vous avez marquées comme rebut. **Déchets de purge** désigne le filament perdu lors des changements de
  couleur, tour de purge comprise.
- **Où va l’argent** répartit les coûts\xA0: matériau, déchets de purge, électricité et machine.
- **Par matériau**, **Par imprimante**, les **Modèles** les plus chers et **Déchets de purge par modèle** montrent où
  il vaut la peine d’économiser.

![Couleurs et heures d’impression](images/19b-auswertung-zeiten.png)

- **Couleurs\xA0:** ce que vous imprimez le plus. Plus il y a de grammes, plus c’est large.
- **Quand on imprime\xA0:** les heures d’impression par jour de la semaine et par heure, avec l’**Utilisation** de chaque
  imprimante.
- **Motifs d’annulation\xA0:** les messages les plus fréquents des impressions annulées.

![Humidité et estimation](images/19c-auswertung-feuchte.png)

- **Humidité et impressions ratées\xA0:** un filament humide fait-il rater plus d’impressions\xA0? La réponse vient à partir
  de 20 impressions avec une mesure de l’AMS. Vous pouvez la désactiver sous Réglages › Suivi.
- **Estimation et réalité\xA0:** de combien le slicer se trompe sur la durée et le poids.
- **Stock\xA0:** ce que vaut votre stock, quelles bobines personne n’a touchées depuis plus de 6 mois et lesquelles sont
  ouvertes et non séchées depuis plus de 60 jours. Cela vaut toujours pour aujourd’hui, quelle que soit la période
  choisie.

Les impressions antérieures reprises de la carte SD ne comptent pas ici.

## 13. Achats

![Achats](images/20-einkauf.png)

Pour ne pas tomber en panne de filament en plein projet, fixez un **Stock minimum** en bobines pour un filament, ici
ou sous Bobine › Modifier.

- **À racheter\xA0:** les filaments sous leur stock minimum, avec la boutique et le dernier prix. Les bobines presque
  vides ne comptent pas dans le stock. **Acheté** crée tout de suite la nouvelle bobine, **Copier la liste** copie la
  liste pour l’emporter.
- **Bientôt vide** montre les filaments qui dureront moins de 4 semaines au rythme des 90 derniers jours, même sans
  stock minimum.
- **Presque vide, sans stock minimum\xA0:** vous l’ajoutez ici directement.

## 14. Ventes

Si vous vendez des impressions, vous écrivez ici vos devis et vos factures, vous suivez les paiements et vous préparez
les déclarations fiscales. C’est prévu pour les entreprises en Allemagne et en Autriche. Chaque facture est en même
temps une facture électronique (ZUGFeRD, profil EN 16931)\xA0: un PDF à lire, avec des données intégrées pour les
logiciels de comptabilité.

FilMaNH crée les documents et prépare les chiffres. La comptabilité et la déclaration fiscale restent de votre ressort
ou de celui de votre expert-comptable.

### La première facture

1. **Saisir l’entreprise\xA0:** Réglages › **Entreprise**. Dès que le nom est saisi, **Ventes** apparaît dans la barre
   latérale.
2. **Vérifier le numéro\xA0:** si vous facturiez jusqu’ici avec un autre programme, saisissez sous **Numéros** le
   prochain numéro libre.
3. **Créer une facture\xA0:** dans **Factures**, cliquez sur **+**. Tapez le nom du client, puis ce que vous vendez, la
   quantité et le prix. À droite, vous voyez le PDF terminé.
4. **Émettre\xA0:** la facture a désormais son numéro et ne peut plus être modifiée.
5. **L’envoyer\xA0:** par **E-mail** ou en **PDF**. Quand l’argent est arrivé, cliquez sur **Payée…**.

Pour les demandes plus importantes, une [commande](#commandes) vaut la peine. Elle regroupe tout, du devis au paiement
en passant par les impressions et le bon de livraison. Si vous vendez régulièrement la même chose, créez un
[article](#articles).

Vous pouvez aussi consulter les factures, enregistrer les paiements et cocher les relances de suivi sur
[iPhone](iphone.md), sur [Android](android.md) et sur la [station](station.md).

### Entreprise

![Entreprise](images/32-einst-firma.png)

Réglages › **Entreprise** contient tout ce qui figure sur vos documents. À droite, vous voyez un exemple de facture
avec ces données.

- **Adresse et contact\xA0:** nom, exploitant ou gérant, adresse, registre du commerce.
- **Fiscalité\xA0:** **Franchise en base de TVA** ou **Avec TVA**, avec le numéro fiscal et le n° TVA intracommunautaire.
  Les autres réglages en cas de TVA sont expliqués sous [Fiscalité](#fiscalité).
- **Banque et PayPal\xA0:** l’IBAN figure sur chaque facture, à côté d’un GiroCode que les apps bancaires savent scanner.
  Sous **Autres comptes**, vous ajoutez p.\xA0ex. un compte d’épargne.
- **En-tête\xA0:** logo (PNG, JPG ou SVG) et couleur. Le [papier à en-tête](#papier-à-en-tête) va plus loin dans la mise
  en page.
- **Numéros\xA0:** le prochain numéro pour chaque type de document. **Modifier…** fixe le format, p.\xA0ex. RE-2026-0001, et
  si la numérotation recommence chaque année, chaque mois ou jamais. FilMaNH note chaque modification, c’est votre
  justificatif en cas de saut dans les numéros.
- **Valeurs par défaut\xA0:** langue, délai de paiement, escompte, validité des devis, délai et frais de relance pour les
  nouveaux documents.
- **Prix TTC pour les particuliers\xA0:** les nouveaux documents destinés à des particuliers commencent avec des prix TVA
  comprise.
- **Avis de retard pour les particuliers** (Allemagne uniquement)\xA0: grâce à cette phrase sur la facture, les
  particuliers sont eux aussi en demeure 30 jours après l’échéance, sans relance (§\xA0286 al. 3 BGB).

### E-mail

FilMaNH peut envoyer directement les documents et les relances. Saisissez pour cela votre boîte sous **Réglages ›
E-mail**. Sans boîte, c’est votre app de messagerie qui s’ouvre.

L’adresse e-mail et le mot de passe suffisent le plus souvent, FilMaNH trouve lui-même le **Serveur de messagerie**.
Faites ensuite un essai avec **Envoyer un e-mail de test**.

- Certains fournisseurs exigent un mot de passe distinct pour les apps de messagerie (mot de passe d’application), par
  exemple Gmail, iCloud et Yahoo.
- Les adresses Outlook.com et Hotmail ne fonctionnent pas. Microsoft n’y accepte plus de mot de passe.
- **Expéditeur selon l’usage\xA0:** les factures, les relances, les devis et les messages de contact peuvent avoir leur
  propre expéditeur. Si le champ est vide, la boîte ci-dessus s’applique.
- **Garder une copie dans «\xA0Envoyés\xA0»** classe aussi chaque e-mail dans votre boîte. FilMaNH ne relève jamais
  d’e-mails.

Avant l’envoi, vous voyez toujours l’e-mail terminé et pouvez tout modifier. Il ne part qu’avec **Envoyer**. Le mot de
passe est conservé dans le trousseau de l’ordinateur. Si une station est l’appareil principal, c’est elle qui envoie
les e-mails, et le mot de passe y est stocké chiffré.

### Clients

![Clients](images/34-kunden.png)

**+** crée un client, un double-clic le modifie. En haut, vous filtrez par entreprises, particuliers, archives et
mots-clés. Le champ de recherche trouve toutes les données, y compris les interlocuteurs et le n° TVA.

![Modifier le client](images/41-kunde-bearbeiten.png)

- **Client\xA0:** entreprise ou particulier, adresse et contact. Les administrations allemandes ont besoin de la
  **Leitweg-ID**. FilMaNH attribue le numéro client si vous n’en saisissez pas.
- **Interlocuteur** (pour les entreprises)\xA0: le **Contact principal** figure dans les nouveaux documents et dans la
  formule d’appel.
- **Adresses de livraison\xA0:** celle marquée **Par défaut pour les nouveaux documents** arrive d’elle-même sur le
  document.
- **Conditions\xA0:** ce que vous avez convenu avec ce client, par exemple le délai de paiement, l’escompte, la remise,
  HT ou TTC. Les nouveaux documents le reprennent.
- **Remarque\xA0:** pour vous seul.

Certaines conditions vont plus loin qu’il n’y paraît\xA0:

- **Le mode de paiement Prélèvement** inscrit le mandat SEPA du client dans les nouvelles factures, sans escompte,
  voir [Prélèvements](#prélèvements).
- **Envoi** retient si le client préfère le courrier, l’e-mail ou **E-mail avec XRechnung**, et met en évidence le
  bouton correspondant dans le document.
- **E-mail de facturation** et **Copie à** valent pour les factures, les avoirs, les relances et les relevés de
  compte. Tout le reste va à l’interlocuteur.
- **Formule d'appel\xA0:** FilMaNH la forme lui-même, p.\xA0ex. «\xA0Madame,\xA0». N’écrivez quelque chose que si elle doit être
  différente.
- **Blocage des relances** exclut le client des relances, jusqu’à une date si vous le souhaitez.

**Vérifier un n° TVA\xA0:** **Vérifier** demande au service européen VIES si le numéro est valide. Uniquement sur votre
clic, et ce numéro ainsi que le vôtre sont alors transmis à l’UE. Si vous avez votre propre n° TVA, vous recevez un
**Numéro de confirmation** comme preuve.

**Reprendre des clients\xA0:** dans le menu **…** en haut, **Importer …** lit un fichier CSV (p.\xA0ex. de Lexware Office,
sevdesk ou Excel) ou une vCard. L’**Aperçu** montre ce qui sera importé. Les clients qui existent déjà sont laissés de
côté, sauf si vous les cochez. L’export se fait au même endroit.

**Saisi deux fois\xA0?** **Fusionner…** dans le menu **…** du client déplace les documents, les commandes et tout le
reste vers le bon client et supprime le doublon. Sinon, les clients qui ont des documents peuvent seulement être
archivés.

### Fiche client

![Fiche client](images/39-kundenakte.png)

Cliquez sur un client, et son histoire s’affiche à droite\xA0: le chiffre d’affaires, les montants en attente, sa
rapidité à payer, ainsi que ses interlocuteurs, commandes, documents et paiements. Un clic ouvre chaque entrée.
L’**Historique des modifications** note quand chaque donnée a été changée.

**Activités\xA0:** notez les appels, les e-mails et les rendez-vous avec **+**. Une **Relance** de suivi vous rappelle le
client un jour précis. Une fois échue, elle figure aussi dans la vue d’ensemble sous **À faire**.

**Comptes connus\xA0:** FilMaNH retient depuis quelle IBAN un client paie et le reconnaît ainsi dans le prochain relevé.
**Oublier** en retire une.

**Relevé de compte …** (menu **…**) réunit pour le client ses factures sur votre papier à en-tête. **Postes ouverts**
montre ce qui reste à payer, **Période** tous les mouvements avec le solde. Vous l’enregistrez en PDF ou l’envoyez par
e-mail. Les documents en devise étrangère n’y figurent pas.

**Protection des données\xA0:** elle se trouve aussi dans le menu **…**.

- **Exporter les données personnelles …** (art. 15 RGPD)\xA0: toutes les données et tous les documents du client dans un
  ZIP, avec un texte contenant les mentions obligatoires.
- **Bloquer (protection des données) …\xA0:** si un client veut être supprimé alors que vous devez encore conserver ses
  documents, cela efface aussitôt tout ce qui ne figure pas sur les documents. Le reste demeure bloqué dans les
  archives jusqu’à la fin du délai. **Lever le blocage** le libère de nouveau, mais ce qui a été effacé ne revient
  pas.
- **Anonymiser …\xA0:** seulement quand tous les délais de conservation sont écoulés. Les documents, les paiements et
  l’historique disparaissent alors définitivement, seul le numéro client reste. Les délais figurent sous
  [Archives](#archives).
- **Supprimer…\xA0:** uniquement pour les clients sans document émis.

### Articles

![Articles](images/42-artikel.png)

Ce que vous vendez souvent, créez-le comme article avec **+**\xA0: nom, prix, unité, c’est tout. Quand vous tapez ensuite
son nom, son numéro ou son EAN dans un document, FilMaNH reprend le reste.

- **Prix par paliers\xA0:** à partir d’une certaine quantité, un autre prix s’applique. Dans le document, il suit la
  quantité tant que vous ne le modifiez pas vous-même.
- **Coût par unité\xA0:** FilMaNH en tire la **Marge**. Si le prix est inférieur au coût, **sous le coût** s’affiche.
  **Contrôle de prix** signifie que la marge fixée sous Réglages › Coûts n’est pas atteinte.
- **EAN, code douanier, pays d’origine\xA0:** pour la facture électronique et la douane.

**À partir d’un projet\xA0:** **Enregistrer comme article …** dans le projet reprend le prix de vente et le prix de
revient par pièce. Les coûts suivent ensuite le projet d’eux-mêmes, par exemple quand des impressions s’ajoutent.
Attendez pour cela que toutes les impressions soient déduites et que toutes les bobines aient un prix. Sinon, il
manquera des coûts et le prix sera trop bas.

**À partir d’une liste\xA0:** **Importer …** dans le menu **…** en haut lit un fichier CSV. Seule la colonne **Nom** est
obligatoire. Les prix par paliers s’écrivent «\xA0quantité: prix\xA0», plusieurs séparés par «\xA0|\xA0», p.\xA0ex. «\xA010: 11,50 | 50:
10\xA0». L’**Aperçu** montre ce qui n’a pas pu être lu. Les articles qui existent déjà sont laissés de côté, sauf si vous
les cochez.

Les articles qui figurent dans un document ne peuvent pas être supprimés, seulement archivés. FilMaNH ne les propose
alors plus.

#### Stock et emplacement

![Article avec stock](images/63-artikel-bestand.png)

Vous imprimez d’avance\xA0? Ouvrez l’article et cliquez sur **Suivre le stock …**. FilMaNH sait alors combien de pièces
sont prêtes et où elles se trouvent. Pour les prestations, laissez simplement cette option de côté.

- **Prélever …** et **Mettre en stock …** modifient le stock, **Compter …** le fixe à la quantité comptée. Une
  erreur\xA0? Dans l’**Historique**, **Annuler** revient sur un mouvement.
- **Emplacement** et **Stock minimum** se modifient d’un clic.

**FilMaNH fait beaucoup de choses tout seul\xA0:**

- Une impression terminée entre en stock si son fichier d’impression est associé à l’article. Les impressions annulées
  et les rebuts ne comptent pas. Vous pouvez désactiver cela avec **Mettre en stock les impressions terminées**.
- Un bon de livraison émis retire les articles, une facture seulement ce qu’aucun bon de livraison n’a encore retiré.
  Une annulation les remet en stock.
- Si le stock ne suffit pas, vous pouvez quand même émettre le document. Le stock devient alors négatif.

**À réimprimer\xA0:** avec **Associer un fichier d’impression …**, vous indiquez à FilMaNH quel fichier correspond à
l’article et combien de pièces donne une impression. Si le stock passe sous le minimum, l’article figure sous **À
réimprimer**. **Planifier …** ajoute au [plan d’impression](#8-plan-dimpression) autant d’impressions qu’il en faut.

**Étiquette …** imprime le nom et le numéro, au choix avec le prix, l’emplacement, un code QR et un code-barres.
Scanner ce code sur l’ordinateur, sur la station ou avec le téléphone mène à l’article. Les imprimantes et les
gabarits sont les mêmes que pour les [bobines](#étiquettes).

![Étiquette d’un article](images/64-artikel-etikett.png)

### Commandes

![Commandes](images/43-auftraege.png)

Une commande regroupe tout ce qui va avec la demande d’un client\xA0: devis, impressions, bon de livraison, facture,
temps de travail et fichiers. Vous voyez à tout moment ce qui est prêt, ce qui reste à livrer et ce qui reste à
facturer.

**+** crée une commande, un titre, un client et une date de livraison suffisent. Une **Priorité** fait ressortir les
plus pressées. Si vous avez déjà émis un devis, **Créer une commande** dans son menu **…** le transforme en commande.
Les postes optionnels et alternatifs ne sont pas repris.

La liste est triée par date de livraison, les dates dépassées sont en rouge. En haut figurent quatre chiffres\xA0:

- **Carnet de commandes\xA0:** ce qu’il vous reste à facturer sur les commandes passées
- **En perspective\xA0:** la valeur de vos demandes et devis
- **Créances ouvertes\xA0:** ce que vos clients vous doivent encore
- **Échéance dépassée\xA0:** ce qui presse

Une commande ne peut être supprimée que tant qu’aucun document n’est émis. Sinon, marquez-la comme annulée ou perdue
par un clic droit.

#### Dans la commande

![Commande](images/44-auftrag.png)

Chaque modification est enregistrée aussitôt. Sous **Lignes** figure ce que le client a commandé. Pour chaque ligne,
deux barres montrent la part livrée et la part facturée. Si vous suivez le [stock](#stock-et-emplacement) d’un
article, vous voyez aussi combien il y en a et combien il en manque. **Planifier …** imprime le reste.

**Le statut suit tout seul.** Vous n’avez pas à vous en occuper, il suit les documents, les impressions et les temps\xA0:

| Statut | Ce qui s’est passé |
|---|---|
| **Demande** | aucun document encore émis |
| **Devis envoyé** | un devis est émis |
| **Commandée** | devis accepté, confirmation de commande ou première facture émise |
| **En cours** | une impression a eu lieu, du temps a été saisi, ou une partie est livrée ou facturée |
| **Terminé** | tous les projets de la commande sont clôturés |
| **Livrée** | toutes les lignes sont livrées |
| **Facturée** | toutes les lignes sont facturées |
| **Payée** | tout est facturé et plus aucune facture n’est en attente |
| **Perdue** | tous les devis sont refusés |

Un clic sur le statut le fixe à la main, aussi sur **Annulée**. Un point derrière lui l’indique. **Statut selon les
documents** le laisse de nouveau suivre tout seul.

Sans lignes, le **Montant de la commande** reprend la confirmation de commande ou le devis le plus récent qui n’a pas
été refusé.

#### Documents issus de la commande

**Document** crée le brouillon suivant et le remplit avec ce qui reste à faire\xA0:

- **Devis** et **Confirmation de commande\xA0:** toutes les lignes
- **Bon de livraison\xA0:** ce qui n’est pas encore livré
- **Facture du reste** et **Facture pro forma\xA0:** ce qui n’est pas encore facturé
- **Facture d’acompte …\xA0:** une part (30\xA0% proposés) ou un montant fixe
- **Facture partielle …\xA0:** les lignes que vous cochez
- **Facture de solde\xA0:** le reste, acomptes déjà déduits. Après un acompte, **Facture du reste** la crée aussi.

Le client, le numéro de commande, l’adresse de livraison et le projet sont repris. Si vous avez déjà écrit des
documents sans commande, **Rattacher des documents …** dans le menu **…** les ajoute. Ils comptent dans les totaux,
mais ne changent pas l’avancement des lignes. **Saisir une facture fournisseur** rattache une dépense à la commande.

#### Fabrication et temps

**Fabrication** montre les [projets](#10-projets) de la commande et l’avancement de leurs impressions. **Créer un
projet** en commence un nouveau, **Rattacher un projet …** en prend un existant. Quand les premières pièces sont
prêtes, **Livraison partielle possible** s’affiche.

**Temps\xA0:** tapez l’activité et cliquez sur **Démarrer**. Le chronomètre continue même si vous quittez FilMaNH.
**Arrêter** arrondit à la minute supérieure. Un oubli\xA0? **Saisir du temps** l’ajoute après coup.

**Facturer** transforme tous les temps facturables encore ouverts en brouillon de facture, avec une ligne par
activité. Si vous supprimez le brouillon, les temps redeviennent à facturer.

#### Finitions

![Finitions](images/44b-nacharbeit.png)

Après l’impression, il reste souvent du travail : retirer les supports, poncer, contrôler, emballer. **Finitions …**,
sous les lignes, fixe ce qu’il y a à faire pour chaque ligne. **Retenir dans l’article pour les prochaines commandes**
reprend les étapes automatiquement à la prochaine commande.

Un clic sur une étape la coche pour toutes les pièces, un autre clic l’annule. Avec un clic droit, vous ne saisissez
qu’une partie, p. ex. 12 sur 25. La commande ne passe à **Terminé** que lorsque toutes les étapes sont faites. Vous
pouvez aussi cocher les étapes sur la Station et sur le téléphone.

#### Dates dans le calendrier

**Ajouter au calendrier** inscrit une date dans le calendrier de votre ordinateur. L’icône du calendrier se trouve à
côté de la date de livraison d’une commande et sur chaque relance ouverte de la fiche client. Pour les factures
ouvertes, **Ajouter au calendrier** est dans le menu **…** et inscrit le jour de l’échéance.

Votre calendrier affiche l’entrée et vous la confirmez. Si la date change plus tard, cliquez à nouveau et supprimez
l’ancienne entrée si elle est encore là. Une fois la date passée, le bouton disparaît. Sur le téléphone, c’est pareil.

#### Post-calcul

![Post-calcul](images/45-nachkalkulation.png)

La commande en valait-elle la peine\xA0? **Post-calcul** compare **Prévu** et **Réel**\xA0:

- **Marge sur coûts variables I\xA0:** le produit moins le matériau, l’électricité, la machine, les pièces achetées et
  les factures fournisseurs
- **Marge sur coûts variables II\xA0:** moins aussi votre travail, avec le **Taux horaire de votre travail** des réglages
- **Marge\xA0:** ce qui reste du produit de la vente

**Coûts au-dessus du prévu** apparaît au-delà de 10\xA0% de plus que prévu. La mention **incomplet** signifie que
certaines impressions ne sont pas déduites ou qu’une bobine n’a pas de prix. Les coûts prévus n’existent que si chaque
ligne est un article avec un coût.

#### Fichiers et historique

**Fichiers** accueille des plans, des modèles 3D, des photos ou le bon de commande, jusqu’à 25 Mo par fichier. Ils
sont compris dans chaque sauvegarde. L’**Historique** note ce qui s’est passé et quand, et ne peut pas être modifié.

#### Facture récapitulative

Plusieurs bons de livraison, une seule facture\xA0: dans **Devis**, faites un clic droit sur un bon de livraison émis et
choisissez **Facture récapitulative …**. Cochez les bons de livraison à inclure, même s’ils viennent d’autres
commandes du même client. **Créer une facture** en fait un brouillon, structuré par bon de livraison. Ceux-ci portent
ensuite la mention **facturé**. Si vous supprimez ou annulez la facture, ils redeviennent à facturer.

#### Traçabilité des matériaux

Votre client a besoin d’un justificatif des matériaux utilisés\xA0? Pour les bons de livraison d’une commande ou d’un
projet, FilMaNH liste pour chaque impression la pièce, la date, l’imprimante, le matériau, la couleur, la bobine et le
**Lot**. Dans le brouillon, **Joindre** l’ajoute au bon de livraison, **Enregistrer…** le garde en PDF. Une fois le
bon de livraison émis, vous le trouvez dans le menu **…**. Le lot vient des données de votre bobine.

### Devis et factures

![Factures](images/35-rechnungen.png)

**Devis** contient tout ce qui vient avant la facture\xA0: devis, confirmations de commande, bons de livraison et
factures pro forma. **Factures** contient les factures, les avoirs et les séries. **+** crée un document, un clic
droit montre ce que vous pouvez en faire. **À relancer** montre les factures en retard dont le dernier délai de
relance est lui aussi dépassé.

#### Brouillon

![Nouvelle facture](images/36-rechnung.png)

Un nouveau document est un **Brouillon**. Il s’enregistre pendant la saisie, et vous voyez le PDF à droite. Vous
pouvez le modifier ou le supprimer à tout moment.

- **Client\xA0:** tapez un nom, un numéro ou une ville. Un nouveau client se crée au passage. **Sans fiche client**
  n’écrit l’adresse que dans ce document. Avec le client arrivent ses conditions.
- **Date\xA0:** les factures portent toujours le jour où vous les émettez. La **Date de prestation** est un jour ou une
  période.
- **Paiement\xA0:** **Pas encore payé** avec un délai de paiement et, si vous le souhaitez, un escompte. Si le client a
  déjà payé, choisissez le moyen de paiement\xA0: la facture confirme alors la réception.
- **Fiscalité\xA0:** FilMaNH choisit le régime de TVA selon le pays et le n° TVA et écrit la mention correspondante sur
  le document, p.\xA0ex. pour les livraisons dans l’UE, l’autoliquidation ou l’exportation. Une marchandise envoyée hors
  de l’UE, y compris en Suisse, est une exportation. Pour de simples prestations vers ces pays, p.\xA0ex. une conception,
  choisissez **Prestation hors UE, non soumise à la TVA**.
- **Prix\xA0:** **HT** ou **TTC**. Au changement, FilMaNH convertit.

**Payé en espèces\xA0?** FilMaNH n’est pas une caisse et ne tient pas de livre de caisse. Vous enregistrez les recettes
en espèces dans votre caisse. La facture note seulement que l’argent y est arrivé.

#### Lignes

![Devis avec titre et poste optionnel](images/46-angebot-positionen.png)

Pendant la saisie, FilMaNH propose des articles et des lignes précédentes, ↓ et Entrée les reprennent. Entrée dans le
prix de la dernière ligne commence la suivante.

Le menu **…** à côté de chaque ligne en propose davantage\xA0:

- **Remise, référence article …\xA0:** une remise pour cette ligne seulement, ainsi que des informations pour la facture
  électronique et la douane. Une **Remise** sous les totaux vaut pour tout le document.
- **Titre, texte, sous-total, saut de page\xA0:** ils structurent les documents plus longs.
- **Poste optionnel** (en plus, au choix du client) et **Poste alternatif** (à la place d’un autre)\xA0: uniquement dans
  le devis. Le client voit le prix, mais il ne compte pas dans le total. Quand vous transformez le devis en facture,
  FilMaNH demande lesquels en font partie.
- **Enregistrer comme article …\xA0:** retient la ligne pour la prochaine fois.

**Textes\xA0:** l’introduction et la conclusion viennent des [modèles de texte](#modèles-de-texte) et peuvent être
modifiées dans le document.

#### Autres informations

**Ajouter une information** sous les textes ajoute ce dont tous les documents n’ont pas besoin\xA0:

- **Adresse de livraison**, si elle est différente
- **Références\xA0:** numéro de commande, projet, contrat ou bon de livraison
- **Devise étrangère\xA0:** la devise et le taux de change avec sa source. La TVA figure alors en plus en euros sur le
  document (§\xA016 al. 6 UStG). Le GiroCode, le prélèvement et la facture de faible montant n’existent qu’en euros.
- **Prélèvement SEPA**, voir [Prélèvements](#prélèvements)
- **Expédition et douane\xA0:** mode d’expédition, numéro de suivi, poids, Incoterms, numéro EORI
- **Pièces jointes\xA0:** PDF, images, CSV, XLSX ou ODS. 20 fichiers au plus, 10 Mo chacun, 20 Mo au total. Ils sont
  ensuite intégrés au PDF et à la facture électronique.

#### Acompte et facture de solde

Pour les commandes plus importantes, vous facturez par étapes. Dans le brouillon, vous choisissez le **Type**. À
partir d’une [commande](#documents-issus-de-la-commande), ces factures se créent directement.

- **Facture d’acompte\xA0:** de l’argent avant la prestation.
- **Facture partielle\xA0:** pour une partie déjà terminée. Elle n’est pas déduite dans la facture de solde.
- **Facture de solde\xA0:** **Déduire un acompte …** retire les acomptes avec leur numéro, leur date et leur TVA. **Reste
  à payer** indique ce qui manque encore.

#### Facture pro forma et bon de livraison

**Facture pro forma\xA0:** pour la douane, pas pour le paiement. Elle a son propre numéro et ne contient pas de facture
électronique. Remplissez **Expédition et douane** et, pour chaque ligne, le code douanier et l’origine.

**Bon de livraison\xA0:** les lignes et les quantités, sans les prix. Si vous en avez saisi dans le brouillon, la facture
les reprendra plus tard.

#### Émettre

**Avant l’émission** liste ce qui manque encore, p.\xA0ex. le n° TVA pour une livraison dans l’UE.

**Émettre** affiche pour contrôle le numéro, le destinataire, la date et le montant. Le document est ensuite figé\xA0: il
ne peut être ni modifié ni supprimé, et le PDF reste tel quel. En cas d’erreur, il y a [Annuler](#annuler).

**Les factures de faible montant** jusqu’à 250\xA0€ TTC (Autriche\xA0: 400\xA0€) n’ont pas besoin de destinataire. Sans lui,
elles ne contiennent pas de facture électronique. Cela vaut uniquement en euros et avec TVA ou en franchise en base,
mais pas pour les livraisons exonérées à l’étranger, les factures de solde, les prélèvements et les ventes à distance.

#### Documents émis

- **PDF** enregistre le document.
- **E-mail** ouvre l’e-mail prêt à partir, avec le PDF en pièce jointe. Les administrations et les clients réglés sur
  **E-mail avec XRechnung** reçoivent en plus la XRechnung.
- **Payée…** enregistre le [paiement](#paiements-sur-la-facture), même partiel.
- **Relancer…** apparaît dès qu’une facture est en retard, voir [Relances](#relances).

Dans le menu **…**, vous tirez d’un document le suivant\xA0: du devis une confirmation de commande ou une facture, de la
facture un bon de livraison. Vous y trouvez aussi **Copier en brouillon**, **Enregistrer en XRechnung…** et, pour les
devis, **Accepté** et **Refusé**. Si vous émettez une confirmation de commande ou une facture à partir d’un devis,
celui-ci est automatiquement considéré comme accepté.

L’**Historique** montre quand le document a été émis, envoyé, payé ou relancé. **Conserver jusqu’au** indique la fin
du délai légal, voir [Archives](#archives).

### Annuler

Les documents émis ne sont jamais supprimés, leurs numéros se suivent sans trou. À la place, il y a **Annuler** dans
le menu **…**.

- **Facture\xA0:** FilMaNH émet aussitôt un avoir pour la totalité du montant. Si le client a déjà payé, la somme y
  figure comme remboursement. **Remboursé…** note que vous avez rendu l’argent.
- **Seule une partie est fausse\xA0?** **Créer un avoir** dans le menu **…** corrige certaines lignes.
- **Facture d’acompte\xA0:** si une facture de solde l’a déjà déduite, annulez d’abord cette dernière.
- **Devis, confirmation de commande, bon de livraison et facture pro forma** passent ensuite à **Annulée**.
  **Rouvrir** revient en arrière.

### Factures récurrentes

![Série](images/47-serien.png)

Pour tout ce qui revient régulièrement, par exemple un contrat de maintenance. Le plus rapide est de partir d’une
facture existante\xA0: dans le menu **…**, **Créer une facture récurrente…**. Pour partir de zéro, allez dans
**Factures** et prenez **+** › **Nouvelle série…**.

Fixez la fréquence, le début et la fin. À droite, vous voyez les prochaines échéances. Ce choix est important\xA0:

- **Vérifier en brouillon\xA0:** vous voyez chaque facture avant qu’elle ne parte.
- **Émettre directement\xA0:** FilMaNH l’émet lui-même.

Écrivez \`{month}\`, \`{quarter}\`, \`{year}\` ou \`{service_period}\` dans l’objet ou dans les lignes, et FilMaNH insère la
période. «\xA0Maintenance {month}\xA0» devient «\xA0Maintenance décembre 2026\xA0».

**Si FilMaNH était fermé,** il rattrape les échéances manquées. L’adresse et le mandat de prélèvement sont repris à
chaque fois des données actuelles du client. Si quelque chose échoue, la facture reste en brouillon ou la série est
suspendue. La vue d’ensemble signale les deux cas.

Sur la page de la série, vous modifiez le modèle et les réglages. **Créer maintenant** avance la prochaine échéance,
**Mettre en pause** saute les échéances jusqu’à **Reprendre**. Si vous supprimez la série, ses factures sont
conservées.

### Paiements

![Paiements](images/48-zahlungen.png)

Qui a payé\xA0? Votre relevé de compte y répond le plus vite. Le nombre à côté de **Paiements** dans la barre latérale
indique les factures en retard que vous pourriez relancer.

#### Relevé de compte

1. Téléchargez le relevé depuis votre banque en ligne ou depuis PayPal. FilMaNH lit **camt.052, camt.053, camt.054**
   (XML ou ZIP), **MT940** et le **CSV** de n’importe quelle banque.
2. Cliquez sur **Importer un relevé …**. Pour un CSV, FilMaNH montre comment il comprend les colonnes. Vous pouvez le
   corriger.
3. Pour chaque opération, FilMaNH propose la facture correspondante. **Accepter … propositions sûres** rapproche d’un
   coup toutes celles qui ont un point vert.

Si deux relevés se chevauchent, rien n’est importé en double. FilMaNH laisse de côté les opérations à venir.

FilMaNH reconnaît un paiement au numéro de facture, au montant (même avec escompte) et au compte du client. Il
reconnaît aussi les paiements groupés, les paiements partiels, les trop-perçus et les rejets de prélèvement.

**Aucune proposition ne convient\xA0?** **Autre …** ou **Rapprocher …** ouvre l’opération. Vous y cherchez vous-même la
facture et décidez de ce que devient la différence\xA0: **Le reste reste ouvert**, **Reste en escompte** ou **Reste en
frais bancaires**. Les dépenses privées et les frais de compte disparaissent avec **Masquer**. **Annuler le
rapprochement** par clic droit corrige une erreur.

En cas de **Rejet de prélèvement**, FilMaNH contre-passe le paiement, et la facture est de nouveau en attente.

#### Paiements sur la facture

**Payée…** sur la facture enregistre un paiement à la main. Si le client paie le montant réduit dans le délai
d’escompte, la facture est considérée comme payée.

Tout n’est pas un paiement. **Solder sans paiement …** dans le menu **…** clôt une facture sans que l’argent arrive\xA0:

- **Escompte** et **Frais bancaires** pour les petites différences
- **Remise**, si vous faites un geste envers le client
- **Créance irrécouvrable**, si vous ne recevrez plus l’argent

Une remise et une créance irrécouvrable demandent un motif. Au régime des débits, l’escompte, la remise et la créance
irrécouvrable réduisent la TVA du mois où vous les saisissez (§\xA017 UStG).

**Le client a trop payé\xA0?** La facture affiche alors **Avoir du client**. Dans le menu **…**, vous notez que vous
l’avez remboursé (**Rembourser l’avoir …**), ou vous l’utilisez pour une autre facture (**Imputer sur une autre
facture …**).

**Une faute de frappe\xA0?** **×** à côté du paiement le retire.

#### Postes ouverts

![Postes ouverts](images/49-offene-posten.png)

Qui vous doit quoi, et depuis quand\xA0? **Postes ouverts** le montre, trié par client. Un clic sur une tranche en haut,
p.\xA0ex. **31–60 jours**, filtre la liste. Avec **Date de référence**, vous voyez la situation d’un jour passé, par
exemple pour la clôture annuelle. **PDF** et **CSV** enregistrent la liste.

#### Prélèvements

Avec le prélèvement SEPA, vous encaissez vous-même vos factures. À configurer une seule fois\xA0:

1. Saisissez sous Réglages › **Entreprise** votre **Identifiant créancier**. Vous l’obtenez auprès de la Bundesbank,
   en Autriche auprès de la banque nationale. **Délai de prélèvement** fixe combien de jours après la facture le
   montant est prélevé, 14 par défaut.
2. Pour le client, réglez sous **Conditions** le mode de paiement sur le prélèvement et ajoutez dans sa fiche, sous
   **Mandats SEPA**, avec **+**, le mandat qu’il vous a signé. Pour les entreprises, il y a le **Prélèvement B2B**. Un
   mandat expire après 36 mois sans prélèvement.

Désormais, les nouvelles factures à ce client portent d’elles-mêmes le prélèvement, sans escompte. La facture annonce
aussi le prélèvement, vous n’avez pas besoin de pré-notification séparée.

Pour encaisser, allez sous Paiements › **Prélèvements**. **Créer un fichier de prélèvements …** enregistre un fichier
(pain.008) que vous téléversez dans votre banque en ligne. S’il manque quelque chose à une facture, la raison figure à
côté. Si la date est trop proche, FilMaNH prend le prochain jour ouvré bancaire.

Avec **Saisir les paiements à la date de prélèvement**, les factures sont considérées comme payées ce jour-là. Sans
cette coche, FilMaNH attend le relevé de compte. Si la banque a refusé le fichier, utilisez **Abandonner …**. Les
paiements déjà saisis restent alors en place\xA0: retirez-les dans la facture avec **×**, puis relancez le prélèvement.

### Relances

![Relancer](images/37-mahnen.png)

Si une facture est en retard, **Relancer…** ouvre une lettre toute prête. FilMaNH propose le niveau, le nouveau délai
et le texte, de l’aimable **Rappel de paiement** jusqu’à la **Dernière relance**. **Créer** enregistre la relance
définitivement, puis vous passez à **PDF** ou à **E-mail**.

Si le client a d’autres factures en retard, cochez-les, et tout tient dans une seule lettre.

**Ce que vous pouvez exiger,** FilMaNH le calcule d’après la loi. C’est vous qui décidez de le demander ou non\xA0:

| | Allemagne | Autriche |
|---|---|---|
| **Intérêts de retard** pour les entreprises | taux de base + 9 points (§\xA0288 BGB) | taux de base + 9,2 points (§\xA0456 UGB) |
| **Intérêts de retard** pour les particuliers | taux de base + 5 points | 4\xA0% |
| Début du retard | 30 jours après l’échéance ou après la première relance | le lendemain de l’échéance |
| **Indemnité forfaitaire de 40,00\xA0€** | entreprises uniquement (§\xA0288 al. 5 BGB) | entreprises uniquement (§\xA0458 UGB) |

- En Allemagne, les particuliers ne sont en demeure qu’après une relance, sauf si la facture porte l’**Avis de retard
  pour les particuliers** (voir [Entreprise](#entreprise)).
- **Frais de relance\xA0:** à partir de la 2e relance, FilMaNH propose votre valeur par défaut. La première relance, qui
  ne fait que déclencher la demeure, ne doit rien coûter. Les frais sont imputés sur l’indemnité forfaitaire.
- FilMaNH fournit le taux de base. S’il en manque un nouveau, la boîte de dialogue le signale, et la prochaine mise à
  jour l’apporte.

**Ne pas relancer un client\xA0:** activez dans ses **Conditions** un **Blocage des relances**, avec une date de fin si
vous le souhaitez.

#### Relances groupées

![Relances groupées](images/50-mahnlauf.png)

Pour relancer tout le monde d’un coup\xA0: Paiements › **Relances groupées** liste les factures en retard par client.
Celles dont le dernier délai est dépassé sont cochées.

1. Vérifiez les coches. **Une lettre par client** réunit plusieurs factures.
2. **Créer … relances**.
3. **Enregistrer tout en PDF …** pour imprimer, ou **E-mail** pour chaque lettre.

Après une **Dernière relance**, plus rien n’est coché. Passez alors à l’étape suivante.

#### Décompte de créance

Si quelqu’un ne paie pas malgré les relances, la société de recouvrement, l’avocat ou le tribunal ont besoin d’un
décompte. Dans **Clients**, faites un clic droit sur le client et choisissez **Décompte de créance …**. FilMaNH
additionne la créance principale, les intérêts, les frais de relance et l’indemnité forfaitaire.

**Copier le texte pour l’injonction de payer** met les chiffres dans le presse-papiers, adaptés à la demande
d’injonction de payer en ligne.

### Dépenses

![Dépenses](images/51-ausgaben.png)

Ici arrivent les factures que vous recevez vous-même\xA0: filament, pièces détachées, électricité, logiciels. FilMaNH
vous prévient avant qu’une facture n’arrive à échéance ou qu’un escompte n’expire.

#### Saisir une facture fournisseur

![Facture fournisseur](images/52-ausgabe.png)

Faites glisser la facture dans la fenêtre, en PDF, en facture électronique ou en photo.

- **Factures électroniques** (XRechnung, ZUGFeRD, Factur-X)\xA0: FilMaNH remplit tout et vérifie les mentions
  obligatoires, les totaux et la TVA.
- **Autres PDF et photos\xA0:** vous recopiez les données. Le fichier est déjà joint.

Si FilMaNH connaît le fournisseur, il reprend ses valeurs par défaut. Il crée les nouveaux au moment de **Saisir**. Si
quelque chose ne va pas, c’est indiqué en haut, par exemple quand la TVA ne correspond pas au taux ou que vous avez
déjà cette facture.

- **Catégorie\xA0:** elle sert à classer le résultat de trésorerie, p.\xA0ex. **Matières et marchandises** ou **Logiciels et
  abonnements**. **Biens de faible valeur** va jusqu’à 800\xA0€ HT (Autriche\xA0: 1\xA0000\xA0€), au-delà, ce sont des
  **Immobilisations**.
- **Régime de TVA\xA0:** avec **Selon le pays\xA0: …**, FilMaNH choisit lui-même. Les factures de l’UE sont une acquisition
  et demandent le n° TVA du fournisseur, pour tous les autres pays, il prend le §\xA013b. Si une marchandise vient de
  l’extérieur de l’UE, p.\xA0ex. du filament de Chine, choisissez vous-même **Importation (TVA à l’importation)**.
- **Montants\xA0:** un seul montant suffit, FilMaNH calcule les autres. **Autre taux ou catégorie** répartit une facture.
- **Commande\xA0:** la facture compte ainsi dans son [post-calcul](#post-calcul).

Le fichier d’origine est conservé sans modification. FilMaNH affiche une facture électronique à droite sous une forme
lisible. Si le fournisseur vous a crédité une somme, cochez **Avoir du fournisseur**. Une erreur de saisie\xA0?
**Annuler…** par clic droit, tant que rien n’est payé.

#### Fournisseurs

**Fournisseurs** montre chez qui vous achetez et pour combien. Sous **Valeurs par défaut**, vous enregistrez ce qui
est identique sur chaque facture, p.\xA0ex. la catégorie, le moyen de paiement ou l’escompte. La suppression n’est
possible que sans factures, sinon il y a **Archiver**.

#### Payer

Pour virer d’un coup toutes les factures en attente\xA0: **Payer** coche celles qui arrivent à échéance dans les 7
prochains jours ou dont l’escompte expire d’ici là. **Créer un fichier de virement …** enregistre un virement groupé
(pain.001) pour la banque en ligne. Il vous faut seulement votre IBAN dans les données de l’entreprise.

Les factures par prélèvement, carte ou PayPal se paient toutes seules et figurent à part. **Enregistrer les paiements
à la date d’exécution** fonctionne comme pour les [prélèvements](#prélèvements). Ici, **Abandonner …** retire aussi
les paiements saisis avec le fichier qui ne figurent pas encore sur le relevé de compte.

#### Résultat (comptabilité de trésorerie)

**Résultat (comptabilité de trésorerie)** compare les recettes et les dépenses de chaque mois, selon le jour du
paiement. **PDF** l’enregistre comme provisoire\xA0: il manque les amortissements, les prélèvements privés, les paiements
au fisc et les dépenses sans facture. Il ne remplace pas une déclaration fiscale.

### Chiffre d’affaires

![Chiffre d’affaires](images/38-umsatz.png)

**Chiffre d’affaires** montre comment se passe votre année\xA0: chiffre d’affaires HT, argent encaissé, montants en
attente et chiffre d’affaires par client. En franchise en base, vous voyez si vous approchez du seuil. Seule votre
propre devise est comptée, une remarque en haut signale les documents dans une autre devise. **CSV** enregistre chaque
tableau.

#### Marge sur coûts variables

![Marge sur coûts variables](images/53-deckungsbeitrag.png)

Le chiffre d’affaires n’est pas le bénéfice. **Marge sur coûts variables** montre ce qui reste après les coûts, par
client, par article ou par commande. Pour les commandes comptent les coûts réels du [post-calcul](#post-calcul), sinon
ceux de l’article.

Un **!** signifie\xA0: incomplet. Il manque alors par exemple le prix d’une bobine, ou une impression n’est pas déduite.
Passez la souris dessus pour savoir ce qui manque.

#### Indicateurs

- **État du jour\xA0:** ce qui est en attente, en retard ou bientôt à échéance. Un clic y mène.
- **Taux d'acceptation\xA0:** combien de vos devis sont acceptés, en nombre et en valeur.
- **Délai de paiement\xA0:** le temps que mettent vos clients, et qui prend le plus son temps.
- **Meilleurs clients et articles\xA0:** les dix qui ont le plus gros chiffre d’affaires.

### Fiscalité

![Fiscalité](images/54-steuer.png)

FilMaNH calcule vos déclarations à l’administration fiscale et vous rappelle les échéances. **L’envoi, c’est à vous de
le faire\xA0:** vous reportez les valeurs dans Mein ELSTER ou FinanzOnline, ou vous y téléversez le fichier.

Réglez d’abord sous Réglages › **Entreprise** › **Fiscalité** ce qui vous concerne. Votre avis d’imposition ou votre
expert-comptable vous le dira\xA0:

- **Régime d’exigibilité\xA0:** avec **Débits**, une facture compte à la date de la prestation, avec **Encaissements**
  seulement à l’arrivée de l’argent. Les acomptes comptent toujours au moment du paiement.
- **Déclaration de TVA\xA0:** mensuelle, trimestrielle ou seulement annuelle.
- **Prolongation permanente du délai** (Allemagne uniquement)\xA0: chaque déclaration de TVA un mois plus tard. Si vous
  déclarez tous les mois, saisissez aussi l’**Acompte spécial**, FilMaNH le déduit en décembre.
- **État récapitulatif\xA0:** mensuel ou trimestriel, dès que vous avez un n° TVA intracommunautaire. En Autriche, il
  suit l’UVA.
- **Ventes à distance dans l’UE\xA0:** pour les ventes à des particuliers dans d’autres pays de l’UE via le guichet
  unique (One-Stop-Shop, OSS). FilMaNH calcule alors avec la TVA du pays de destination.

#### Échéances

**Échéances** liste toutes les déclarations de l’année avec leur état. Après l’envoi, cliquez dans la déclaration sur
**Marquer comme déposée …**. Si les chiffres changent encore ensuite, FilMaNH vous le signale\xA0: **Modifiée depuis le
dépôt**. Vous envoyez alors une déclaration rectificative.

| Déclaration | Allemagne | Autriche |
|---|---|---|
| Déclaration de TVA (UVA) | le 10 du mois suivant, un mois plus tard avec la prolongation permanente du délai | le 15 du deuxième mois suivant |
| seulement annuelle | le 31 juillet de l’année suivante | |
| État récapitulatif | le 25 du mois suivant | à la fin du mois suivant |
| OSS | à la fin du mois qui suit le trimestre | de même |

Si une échéance tombe un week-end ou un jour férié national (Autriche\xA0: aussi le Vendredi saint et le 24 décembre), le
jour ouvrable suivant s’applique, sauf pour l’OSS. Les jours fériés régionaux ne comptent pas.

**FilMaNH vous avertit des seuils\xA0:**

| Seuil | Allemagne | Autriche |
|---|---|---|
| Franchise en base | 25\xA0000\xA0€ l’année précédente, 100\xA0000\xA0€ l’année en cours | 55\xA0000\xA0€, 60\xA0500\xA0€ l’année en cours |
| Régime des encaissements | 800\xA0000\xA0€ de chiffre d’affaires l’année précédente | 110\xA0000\xA0€ |
| Déclaration de TVA mensuelle | plus de 9\xA0000\xA0€ de TVA l’année précédente | plus de 100\xA0000\xA0€ de chiffre d’affaires |
| Déclaration de TVA trimestrielle | plus de 2\xA0000\xA0€ de TVA l’année précédente | |
| État récapitulatif mensuel | livraisons dans l’UE de plus de 50\xA0000\xA0€ par trimestre | suit l’UVA |
| Ventes à distance | 10\xA0000\xA0€ | 10\xA0000\xA0€ |

En franchise en base, vous voyez à la place des déclarations votre chiffre d’affaires et le seuil.

#### Déclaration de TVA

![Déclaration de TVA](images/55-voranmeldung.png)

Le tableau suit le formulaire, avec les mêmes numéros de case. Cliquez sur une case pour voir chaque document qui la
compose. La TVA déductible vient de vos [dépenses](#dépenses).

- **PDF** et **Liste des pièces** (CSV) servent à reporter les valeurs et à les archiver.
- **Fichier pour FinanzOnline** (Autriche) enregistre l’UVA (U30) en XML. Il faut pour cela le numéro fiscal à 9
  chiffres dans les données de l’entreprise.

#### État récapitulatif

**DEB/ESL** liste les livraisons et prestations aux entreprises d’autres pays de l’UE, par n° TVA et en euros entiers.
Si un numéro manque ou n’est pas vérifié, c’est indiqué à côté, voir [Clients](#clients). Vous y téléversez **Fichier
pour ELSTER** (CSV) ou **Fichier pour FinanzOnline** (XML).

#### OSS

Vous voyez ici si vous approchez du **Seuil** de 10\xA0000\xA0€, et en dessous la déclaration du trimestre par pays. **CSV**
l’enregistre pour la reporter sur le portail\xA0: en Allemagne auprès du BZSt, en Autriche dans FinanzOnline.

### Archives

![Archives](images/56-archiv.png)

Fiscalité › **Archives** est là pour le jour où quelqu’un pose des questions.

- **Export pour contrôle fiscal\xA0:** lors d’un contrôle, l’administration allemande demande vos données sous forme
  électronique (§\xA0147 al. 6 AO). **Exporter…** les réunit dans un ZIP que lisent des logiciels d’audit comme IDEA.
- **Documentation des procédures\xA0:** FilMaNH vous écrit un brouillon qui décrit comment vos factures sont créées et
  sauvegardées. Vous complétez vous-même les passages entre crochets.
- **Toutes les données de vente\xA0:** un ZIP qui contient tout, si vous changez de programme ou voulez votre propre
  copie.
- **Clients dont les délais sont écoulés\xA0:** leurs données doivent être effacées si rien ne s’y oppose (art. 17 RGPD).
  **Anonymiser …** mène au client.

**Durées de conservation,** calculées à partir de la fin de l’année\xA0:

| Document | Allemagne | Autriche |
|---|---|---|
| Factures, avoirs, factures fournisseurs, relevés de compte | 8 ans | 7 ans |
| Devis, confirmations de commande, factures pro forma, relances | 6 ans | 7 ans |
| Documentation des procédures | 10 ans | 7 ans |
| Bons de livraison | jusqu’à la facture | 7 ans |

Le délai commence à la fin de l’année civile. Il ne prend pas fin tant que l’administration peut encore modifier
l’impôt (délai de prescription). En cas de doute, demandez à votre expert-comptable. FilMaNH ne supprime rien de
lui-même.

### Pour l’expert-comptable

**Pour l’expert-comptable…**, en haut de **Factures**, réunit tout ce qui concerne une période dans un ZIP\xA0: vos
documents et relances en PDF, les factures fournisseurs d’origine et des listes en CSV. Choisissez la période,
**Enregistrer…**, envoyez, c’est fait.

**Votre expert-comptable travaille avec DATEV\xA0?** Cochez **Lot d’écritures DATEV** (Allemagne uniquement). Le cabinet
vous dit quoi saisir, FilMaNH le retient\xA0:

- **Numéro de conseiller**, **Numéro de mandant** et **Plan comptable** (SKR 03 ou SKR 04)
- **Débiteurs** et créanciers\xA0: tous sur un compte collectif ou chacun sur son propre compte, K-1001 devient alors
  p.\xA0ex. 11001
- des **Comptes** différents, si besoin. Laissés vides, ceux du plan comptable s’appliquent. Vous ne devez saisir
  vous-même que le compte des produits à 0\xA0% de TVA.

Les paiements, escomptes et frais bancaires ne sont compris que si vous cochez **Comptabiliser aussi paiements,
escomptes et frais bancaires**. Sinon, l’expert-comptable les saisit d’après les relevés de compte. Le lot n’est pas
validé, le cabinet le fait après vérification. S’il manque le taux de change d’un document en devise étrangère,
l’enregistrement s’arrête avec un message.

### Papier à en-tête

![Papier à en-tête](images/33-briefbogen.png)

Un logo et une couleur ne vous suffisent pas\xA0? **Concevoir le papier à en-tête…** sous Réglages › **Entreprise**
montre la page telle qu’elle sera imprimée. Chaque modification vaut pour les nouveaux documents. Ceux qui sont émis
gardent leur aspect.

- **Gabarit\xA0:** **Classique**, **Moderne**, **Compact** ou **Vide** comme point de départ.
- **Insérer\xA0:** texte, image, trait, forme, pied de page ou logo. Faites-les glisser à leur place, les poignées
  changent la taille, un double-clic modifie le texte.
- **Insérer un champ** ajoute une information des données de l’entreprise, p.\xA0ex. l’IBAN. Si vous la changez là-bas,
  elle change ici aussi.
- **Calques** à gauche\xA0: ce qui est en haut est devant. L’œil masque, le cadenas verrouille.
- **Police\xA0:** six sont fournies. **Sur cet ordinateur** prend une police installée, **Charger une police…** un
  fichier TTF ou OTF.
- **Fond imprimé\xA0:** choisissez le PDF de votre imprimeur ou une image A4. La page 2 sert aux pages suivantes.

La zone d’adresse, le bloc d’informations et les lignes restent fixes selon DIN 5008, pour que l’enveloppe à fenêtre
convienne. Un élément placé dans la zone d’adresse ou qui cache le bloc d’informations ou le texte est entouré de
rouge.

**Touches\xA0:** les éléments s’alignent quand vous les faites glisser, sauf avec la touche ⌘ enfoncée (Windows\xA0: Ctrl).
Les flèches déplacent de 0,5 mm, avec ⇧ de 5 mm. ⌘Z annule, ⌘D duplique, ⌘+ et ⌘− zooment.

### Modèles de texte

![Modèles de texte](images/40-textvorlagen.png)

FilMaNH fournit des textes pour les documents, les relances et les e-mails. Si vous voulez les vôtres, ouvrez Réglages
› **Entreprise** › **Modèles de texte** › **Modifier…**.

1. Choisissez l’usage à gauche, p.\xA0ex. **Facture** ou **Première relance**, et la langue en haut.
2. **Créer un modèle personnel** part du texte intégré.
3. Écrivez. À droite, vous voyez l’aperçu avec de vraies valeurs.
4. Cochez **Par défaut pour les nouveaux documents** pour que le modèle s’applique désormais.

Si vous en avez plusieurs, choisissez celui que vous voulez à côté de **Textes**, dans le document et lors d’une
relance.

À l’émission, FilMaNH remplace les **Variables** par les vraies valeurs. Vous les insérez avec **{ }**, le menu ne
montre que celles qui conviennent. Les plus importantes\xA0:

| Domaine | Variables |
|---|---|
| Client | \`{salutation}\`, \`{customer}\`, \`{customer_number}\`, \`{contact}\` |
| Document | \`{number}\`, \`{date}\`, \`{due}\`, \`{valid_until}\`, \`{subject}\`, \`{order_ref}\`, \`{order_no}\`, \`{project}\`, \`{delivery_date}\` |
| Période | \`{service_period}\`, \`{month}\`, \`{quarter}\`, \`{year}\` |
| Montants | \`{amount}\`, \`{net}\`, \`{open}\`, \`{discount}\`, \`{discount_amount}\`, \`{discount_date}\` |
| Impression | \`{material}\`, \`{weight}\`, \`{print_time}\` du projet du document |
| Relance | \`{dunning_level}\`, \`{invoices}\`, \`{fee}\`, \`{interest}\`, \`{deadline}\`, \`{several}\` |
| Entreprise | \`{company}\`, \`{sender}\` |

Sur le document, la formule d’appel figure déjà au-dessus du texte, \`{salutation}\` est prévu pour les e-mails.

**N’afficher un texte que parfois\xA0:** \`{if discount}…{else}…{/if}\` affiche la première partie s’il y a une valeur,
sinon la seconde. Exemple\xA0: \`{if discount}En cas de paiement avant le {discount_date}, déduisez
{discount}.{else}Payable avant le {due} sans escompte.{/if}\`. \`{if not discount}\` inverse la condition. Dans les
relances, \`{if several}\` vaut pour les lettres qui portent sur plusieurs factures.

## 15. Réglages

**Réglages** se trouve dans la barre latérale, sur Mac aussi dans le menu FilMaNH (⌘,).

### Général

- **Apparence\xA0:** Clair, Sombre ou comme le système.
- **Couleurs\xA0:** **Vives** ou **Neutres**. Neutres retire leur couleur propre aux symboles et aux cartes.
- **Langue\xA0:** sept au choix. Sans choix, celle du système s’applique.
- **Continuer après la fermeture** et **Lancer avec l’ordinateur\xA0:** laissez de préférence les deux activés, FilMaNH
  ne manquera ainsi aucune impression.

### Notifications

![Notifications](images/21b-einst-mitteilungen.png)

Pour chaque événement, vous choisissez si l’**Ordinateur** et le **Téléphone** vous préviennent. Activés par défaut\xA0:

- **Terminé**, sur les deux
- **Incident**, sur les deux\xA0: l’imprimante s’est arrêtée, a annulé ou n’est plus joignable en pleine impression. Si
  vous avez mis en pause ou annulé vous-même, rien ne s’affiche. Seules les imprimantes qui ne disent pas qui a appuyé
  sur pause (la plupart, sauf Bambu Lab) le signalent quand même après une minute.
- **Pause imminente**, sur les deux\xA0: 5 minutes avant que l’impression s’arrête pour insérer une pièce ou changer de
  couleur.
- **Bobine insuffisante** et **Nouvelle bobine détectée**, seulement sur l’ordinateur

Le reste s’active selon vos besoins\xA0: **Première couche terminée**, **Mi-parcours**, **Plateau refroidi** (la pièce peut
être retirée), **Bobine presque vide**, **AMS trop humide** (à partir de 50\xA0%), **Séchage terminé** et **Entretien à
faire**.

En dessous\xA0:

- **Notifications sur cet ordinateur\xA0:** désactivé, plus rien ne s’affiche ici. Le téléphone continue de prévenir.
- **Même quand l’app du téléphone est fermée\xA0:** Désactivé par défaut. Une fois activé, les notifications arrivent
  aussitôt sur le téléphone, via l’app libre ntfy. Installez-la, touchez **+** et saisissez le sujet que FilMaNH
  affiche. Seuls le nom de l’imprimante et l’événement sont envoyés, pour les bobines aussi le numéro et le filament,
  jamais le nom de l’impression, via ntfy.sh. Quiconque connaît le sujet peut les lire\xA0; **Nouveau sujet** l’en exclut.
  Avec **Serveur personnel**, vous utilisez le vôtre. Pour les iPhone, il lui faut \`upstream-base-url:
  "https://ntfy.sh"\`, sinon le message arrive en retard.
- **Sons\xA0:** pour **Terminé** et **Erreur**. Avec **Choisir un fichier…**, vous prenez le vôtre, jusqu’à 15 secondes.

### Imprimantes

![Réglages des imprimantes](images/22-einst-drucker.png)

**Ajouter\xA0:** **Rechercher sur le réseau** trouve les nouvelles imprimantes. Si l’une d’elles est sur un autre réseau,
saisissez-le à côté ou indiquez directement son adresse IP. La même saisie sert en cas de nouvelle adresse ou de
nouveau code d’accès\xA0: le bouton s’appelle alors **Mettre à jour**, et les attributions et l’historique restent.

**Heures d’impression à ce jour\xA0:** saisissez la valeur affichée sur l’écran de l’imprimante. FilMaNH continue de
compter à partir de là.

**Éclairage intérieur\xA0:** **Allumer au démarrage** et **Éteindre après l’impression**, tout de suite ou au bout de 30
minutes au plus. Après une annulation, la lumière reste allumée pour que vous voyiez ce qui se passe. Les deux ne
fonctionnent que tant que FilMaNH tourne.

**Plan d'impression\xA0:** pendant les **Heures de repos**, aucune impression planifiée ne commence, de 22 h à 7 h par
défaut. **Temps de changement** est la pause entre deux impressions, 15 minutes par défaut.

### Coûts

![Coûts](images/23-einst-kosten.png)

FilMaNH calcule le coût d’une impression à partir de ces données\xA0:

- **Devise et TVA\xA0:** préréglées selon votre pays. **TTC** ou **HT** fixe la façon dont les prix sont affichés et
  saisis.
- **Électricité\xA0:** le **Prix de l’électricité** par kWh et la puissance de l’imprimante. Si vous n’en indiquez pas,
  FilMaNH prend la moyenne mesurée par Bambu, p.\xA0ex. 80 W pour l’A1 mini avec du PLA. Pour les imprimantes sans valeur
  mesurée, comme la Snapmaker U1, **Puissance manquante** s’affiche jusqu’à ce que vous la saisissiez.
- **Achat des imprimantes\xA0:** le prix d’achat divisé par la **Durée d’utilisation**. 799\xA0€ sur 5\xA0000 heures
  d’impression font 0,16\xA0€ par heure. Ce montant compte toujours avec le prix d’achat actuel, même pour les anciennes
  impressions. Sans **Inclure dans les coûts**, il n’est pas compté.
- **Prix de vente\xA0:** le taux horaire, la **Marge** et la **Majoration pour impressions ratées** pour le calcul du
  prix. Le taux horaire ne vaut que pour votre temps de travail, jamais pour la durée d’impression.

### Entreprise et e-mail

Ces deux rubriques font partie des ventes et y sont expliquées\xA0: [Entreprise](#entreprise) et [E-mail](#e-mail).

### Suivi

![Suivi](images/24-einst-erfassung.png)

- À partir de quand une bobine compte comme **Presque vide**
- si FilMaNH apprend de vos pesées et crée lui-même les bobines Bambu avec RFID
- **Conserver les fichiers d’impression\xA0:** le fichier et l’image ou seulement l’image, et la place qu’ils occupent au
  maximum
- **Télécharger les timelapses\xA0:** une fois après l’impression. Vous n’avez ensuite plus besoin de l’imprimante pour
  cela.
- **Récupérer les fichiers d’impression du slicer\xA0:** si vous imprimez depuis Bambu Studio ou OrcaSlicer sur cet
  ordinateur, FilMaNH prend le fichier directement là. La consommation est ainsi déduite même si l’imprimante ne le
  fournit pas.
- **Humidité dans les statistiques\xA0:** y affiche **Humidité et impressions ratées**. La mesure a lieu même si
  l’interrupteur est désactivé.
- **Demander après l’impression\xA0: c’est réussi\xA0?** Activé par défaut.

### Téléphone

![Téléphone](images/28-einst-iphone.png)

**Afficher le code QR** associe un téléphone\xA0: dans l’app, touchez **Associer à l’ordinateur** et scannez. Vous pouvez
en associer autant que vous voulez. Sous **Appareils associés**, vous les retirez.

![Associer un téléphone](images/29-iphone-koppeln.png)

La première fois, le système demande si FilMaNH peut accepter des connexions. Répondez **Autoriser**, sous Windows
pour les réseaux privés. Si cela ne marche toujours pas sous Windows, **Autoriser** à côté de **Pare-feu Windows**
s’en charge.

La connexion reste sur votre réseau et est chiffrée. Ce que font les apps est décrit dans les manuels pour
[iPhone](iphone.md) et [Android](android.md).

### Station

![Station](images/30-einst-station.png)

La [FilMaNH Station](https://github.com/NikolausH76/FilMaNH-Station) est un écran tactile à
côté des imprimantes, avec une balance et une imprimante d’étiquettes si vous le souhaitez. Pour l’associer\xA0:

1. Activez **Autoriser la station**.
2. Choisissez cet ordinateur sur la station.
3. Les deux affichent le même code à six chiffres. S’il correspond, cliquez sur **Autoriser**.

![Associer la station](images/31-station-koppeln.png)

Si la station ne trouve pas l’ordinateur sous Windows, **Autoriser** à côté de **Pare-feu Windows** aide ici aussi. Ce
qu’elle sait faire est décrit dans le [manuel de la station](station.md).

### La station comme appareil principal

La station peut aussi prendre les commandes. Elle suit alors les impressions jour et nuit, et votre ordinateur peut
rester éteint. Vous utilisez FilMaNH sur l’ordinateur comme avant, et tout ce que vous modifiez arrive sur la station.

**Voici comment faire\xA0:**

1. **Rechercher une station**, puis **Coupler**, et autorisez le code sur la station. Si FilMaNH ne la trouve pas,
   saisissez son adresse IP. Le routeur l’indique.
2. **Transférer …** envoie toutes les données à la station, seules les vidéos timelapse restent ici.
3. Dès que la station a confirmé la reprise, FilMaNH redémarre. C’est fait.

Une nouvelle station sans écran s’appelle **nouvelle, sans écran** dans la liste. **Configurer** la couple sans code,
voir [Station sans écran](station.md#sans-écran).

Ensuite, vous réglez ici aussi son Wi-Fi, sa langue et son fuseau horaire, vous la mettez à jour ou la redémarrez.

**Bon à savoir\xA0:**

- **Associe de nouveau tes téléphones une fois,** car ils parlent maintenant à la station. FilMaNH affiche le code QR
  comme avant sous Réglages › **Téléphone**. Il en va de même après le retour des données.
- **Si la station est éteinte,** cet ordinateur se connecte lui-même aux imprimantes au bout d’environ 15 secondes.
  Vous voyez l’impression en cours et l’image en direct. La consommation n’est de nouveau déduite qu’au retour de la
  station.
- **Des versions différentes** sont signalées en haut de la fenêtre. Si la station est plus récente, **Mettre à jour**
  mène à la mise à jour de FilMaNH. Si elle est plus ancienne, vous la mettez à jour sous Réglages › **Station**.
- **Récupérer …** refait de cet ordinateur l’appareil principal, avec toutes les données de la station. Celle-ci
  continue alors de travailler avec lui. **Récupérer et découpler …** la sépare complètement.
- **Station en panne\xA0?** **Continuer sans la station** reprend le dernier état, que cet ordinateur enregistre toutes
  les 30 secondes. Les photos et les timelapses des impressions depuis le transfert restent sur la station.

### Données

![Données](images/25-einst-daten.png)

**Sauvegarde\xA0:** FilMaNH sauvegarde chaque jour et garde les 14 derniers états. **Sauvegarder maintenant** en crée une
tout de suite, **Restaurer…** rétablit un ancien état.

Les sauvegardes se trouvent elles aussi dans le dossier des données, donc sur le même disque. S’il tombe en panne,
elles sont perdues avec lui. Choisissez donc sous **Deuxième dossier** un autre disque, une clé USB ou un dossier
cloud. S’il n’est pas disponible, FilMaNH rattrape les copies plus tard.

**Ce qu’elles contiennent\xA0:** les bobines, les mouvements, les impressions et les réglages. Les photos, les fichiers
d’impression et les timelapses sont trop volumineux. Ils se trouvent dans le **Dossier des données**. Si vous changez
d’ordinateur, copiez-le aussi.

**En cas de problème\xA0:** si la base de données est endommagée, FilMaNH la répare au démarrage ou prend la dernière
sauvegarde lisible. Il vous dit ce qui s’est passé. Si le disque se remplit, il vous avertit à temps.

**Export** et **Import\xA0:** toutes les données dans un fichier JSON. Un import remplace les données actuelles, qui sont
conservées comme sauvegarde. **Historique d’impression** enregistre toutes les impressions avec leur coût en CSV.

**Factures dans les anciennes sauvegardes\xA0:** s’il manque dans un ancien état des documents que vous avez émis depuis,
FilMaNH vous avertit avant de le restaurer. Il n’attribue ensuite pas leurs numéros une deuxième fois.

**Avec une station comme appareil principal**, les sauvegardes se trouvent sur sa carte SD et sur une clé USB, s’il y
en a une. Cet ordinateur garde en plus une copie quotidienne. **Restaurer…** et **Import** remplacent alors les
données de la station.

### Spoolman

Vous utilisez Spoolman\xA0? Les deux restent alors synchronisés. Sous Réglages › **Données**, vous saisissez l’adresse,
**Vérifier** montre ce qui passe dans quel sens, **Connecter** lance la synchronisation. Elle a lieu chaque minute.

- **Les nouvelles bobines** apparaissent de l’autre côté, avec leur filament et leur fabricant.
- **La consommation** va dans les deux sens. Ce que d’autres imprimantes déduisent dans Spoolman apparaît dans FilMaNH
  sous **Depuis Spoolman**.
- **Le lieu de stockage, le lot, la remarque et les étiquettes NFC** sont synchronisés. Si les deux côtés changent en
  même temps, FilMaNH l’emporte.
- **Supprimer\xA0:** les bobines que vous supprimez dans FilMaNH ne disparaissent de Spoolman que si FilMaNH les y a
  créées et que rien n’y a été consommé. Dans l’autre sens, Spoolman ne supprime rien dans FilMaNH.
- **Déconnecter** arrête la synchronisation. À la prochaine connexion, tout est rattrapé.

**Vous voulez juste déménager une fois\xA0?** **Importer depuis Spoolman** lit les bobines du serveur ou d’un fichier
d’export, sans connexion permanente.

Les bobines d’un diamètre autre que 1,75 mm restent toujours dans Spoolman.

### Mises à jour et À propos de FilMaNH

![À propos de FilMaNH](images/26-einst-ueber.png)

FilMaNH cherche des mises à jour toutes les heures et les télécharge en arrière-plan. Elles s’installent au prochain
démarrage, ou tout de suite avec **Installer la version …**. Ce qui change figure sous **Nouveautés …**. Les deux
peuvent être désactivés. L’authenticité de chaque mise à jour est vérifiée avant l’installation.

Le **catalogue de filaments** se tient à jour tout seul. **Mettre à jour** charge le plus récent tout de suite.

**Diagnostic** › **Copier** nous aide quand quelque chose ne marche pas, voir [Questions
fréquentes](#19-questions-fréquentes).

**Recommander** copie le lien vers FilMaNH. **Soutenir FilMaNH** mène à Ko-fi. FilMaNH reste gratuit. Si le cœur vous
en dit, offrez un café.

### Aide

Ce manuel, avec une recherche et dans votre langue. **F1** l’ouvre de partout. Sous **Visite guidée**, vous relancez
la présentation, en entier ou à partir d’un chapitre.

## 16. En arrière-plan

Quand vous fermez la fenêtre, FilMaNH continue et suit vos impressions. Vous le reconnaissez à son icône\xA0: sur Mac en
haut à droite dans la barre des menus, sous Windows en bas à droite à côté de l’horloge.

Pendant une impression, l’icône devient une bobine de la couleur du filament. Sur Mac, la progression figure à côté,
sous Windows, elle apparaît quand vous passez la souris dessus. Si plusieurs imprimantes travaillent, vous voyez
plusieurs bobines.

**L’icône est invisible\xA0?** Windows 11 cache les nouvelles icônes derrière la flèche **^**. Faites-la glisser de là
sur la barre des tâches.

**Quitter complètement\xA0:** **Quitter** dans le menu de l’icône, sur Mac aussi ⌘Q.

## 17. Clavier et scanner

![Commandes](images/27-befehle.png)

S’il ne faut retenir qu’un raccourci, c’est celui-ci\xA0: **⌘K** (Mac) ou **Ctrl+K** (Windows). Tapez ce que vous
cherchez, une bobine, un client, une impression, ou ce que vous voulez faire, p.\xA0ex. **Nouvelle commande**.

| Mac | Windows | Ce qui se passe |
|---|---|---|
| ⌘K | Ctrl+K | recherche et commandes |
| F1 | F1 | aide |
| ⌘[ ou ⌘← | Alt+← | retour, le bouton Précédent de la souris fonctionne aussi |
| ⌘] | Alt+→ | de nouveau en avant |
| ⌘F | Ctrl+F | rechercher, dans les listes des ventes |
| ⌘N | Ctrl+N | créer, dans les listes des ventes |

**Glisser au lieu de cliquer\xA0:** un fichier d’impression déposé sur la fenêtre est vérifié. Des images déposées sur
une impression ou un projet deviennent des photos. Des fichiers déposés sur un modèle y sont joints.

**Lecteur de codes-barres\xA0:** si vous scannez l’étiquette d’une bobine ou d’un [article](#stock-et-emplacement),
celui-ci s’ouvre. L’EAN d’une nouvelle bobine ouvre **Nouvelle bobine**.

## 18. Données et confidentialité

En bref\xA0: tout reste chez vous. Pas de compte, pas de cloud.

- **Toutes les données sont sur votre ordinateur,** y compris les fichiers d’impression, les photos et les timelapses.
  Vous ouvrez le dossier sous Réglages › **Données** › **Dossier des données**.
- **Les codes d’accès et les mots de passe** de la messagerie et des caméras sont dans le trousseau du système.
- **L’image de la caméra** vient directement de l’imprimante ou de votre propre caméra, uniquement pendant que vous
  regardez, et n’est pas enregistrée.
- **Sur l’imprimante**, FilMaNH ne fait que lire. Il commande l’éclairage intérieur, sur certaines imprimantes la
  caméra pour **Direct**, et ne supprime que les fichiers que vous choisissez sous **Stockage**.
- **Du slicer**, FilMaNH ne lit que les fichiers d’impression que Bambu Studio et OrcaSlicer enregistrent au moment
  d’imprimer. Vous pouvez le désactiver sous [Suivi](#suivi).

**Sur le réseau**, FilMaNH ne répond que si vous avez associé un téléphone ou activé **Autoriser la station**. La
connexion est chiffrée, et seuls les appareils associés reçoivent des données (port 47474 ou l’un des neuf suivants).

**Si une station est l’appareil principal,** les données s’y trouvent, codes d’accès compris. Cet ordinateur récupère
toutes les 30 secondes une copie du stock.

**Sur Internet**, FilMaNH ne va que pour\xA0:

- chercher et télécharger des mises à jour, actualiser le catalogue de filaments
- envoyer des e-mails par votre fournisseur, si vous configurez une boîte
- envoyer les notifications via ntfy, si vous l’activez\xA0: seulement le nom de l’imprimante et l’événement, pour les
  bobines aussi le numéro et le filament
- lire la page d’un lien de boutique, si vous en collez un
- vérifier un n° TVA auprès du service européen VIES, si vous cliquez sur **Vérifier**
- joindre l’adresse Spoolman que vous saisissez vous-même

La déclaration de confidentialité complète\xA0: [DATENSCHUTZ.md](../DATENSCHUTZ.md) (en allemand et en anglais).

## 19. Questions fréquentes

### Imprimantes et connexion

**L’imprimante est introuvable.** Est-elle allumée et sur le même réseau\xA0? Si elle est sur un autre, saisissez ce
réseau ou son adresse IP sous Réglages › Imprimantes.

**L’imprimante affiche «\xA0connexion…\xA0» alors qu’elle est allumée.** Les imprimantes n’acceptent que peu de connexions à
la fois. Bambu Studio, OrcaSlicer et Home Assistant en occupent aussi une, mais pas l’app mobile de Bambu. Fermez l’un
d’eux. FilMaNH réessaie de lui-même et rattrape l’impression.

**«\xA0macOS refuse à FilMaNH l’accès au réseau local\xA0».** Activez FilMaNH dans les Réglages Système sous Confidentialité
et sécurité › **Réseau local**, puis redémarrez-le. Le bouton **Ouvrir Réglages Système** de la vue d’ensemble y mène.
S’il est déjà activé, désactivez-le puis réactivez-le.

**L’imprimante a une nouvelle adresse IP.** FilMaNH la retrouve lui-même au bout de quelques minutes. Sinon, cliquez
sous Réglages › Imprimantes sur **Rechercher sur le réseau**, puis sur **Utiliser la nouvelle adresse**.

**«\xA0Code d’accès incorrect\xA0».** Le code de l’imprimante a changé, par exemple après une réinitialisation. Ouvrez
l’imprimante dans la barre latérale et saisissez-y le nouveau.

**Dois-je activer le mode LAN ou le mode développeur\xA0?** Pas avec Bambu Lab ni Snapmaker. Anycubic, l’Elegoo Centauri
Carbon 2 et le plus souvent Flashforge ont besoin du mode LAN, voir [Autres
imprimantes](#autres-imprimantes-expérimental).

**Direct n’affiche aucune image.** Avec «\xA0La vidéo via LAN est désactivée sur l’imprimante\xA0», activez **LAN Mode
Liveview** sur l’imprimante. Avec «\xA0Caméra occupée\xA0», fermez les autres vues en direct, par exemple dans Bambu Studio.

### Stock et coûts

**Le stock est faux.** [Pesez](#peser) la bobine une fois. Chaque pesée apprend quelque chose à FilMaNH, qui calcule
ensuite plus juste.

**«\xA0Prix manquant\xA0» dans les coûts.** Une bobine de l’impression n’a pas de prix. Saisissez-le sous Bobine ›
**Modifier**, FilMaNH recalcule les coûts.

**L’ordinateur était éteint pendant une impression.** Ce n’est pas grave. Au prochain démarrage, FilMaNH rattrape
l’impression et la déduit, même si l’imprimante est éteinte entre-temps.

**Comment obtenir une photo de la pièce terminée\xA0?** Activez le timelapse dans Bambu Studio au moment de l’envoi, pour
chaque impression séparément. Ou ajoutez votre propre photo dans l’impression.

### Obtenir de l’aide

**Quelque chose ne fonctionne pas.** Écrivez-nous sur GitHub, de préférence juste après le problème\xA0:

1. Dans FilMaNH, Réglages › À propos de FilMaNH › **Diagnostic** › **Copier**.
2. Sur GitHub, ouvrez le formulaire [Fehler melden / Report a
   bug](https://github.com/NikolausH76/FilMaNH/issues/new/choose) et collez-y le diagnostic.

Le diagnostic montre ce que les imprimantes ont signalé en dernier et ce que FilMaNH en a fait. Il ne contient ni
numéros de série, ni adresses, ni codes d’accès, ni noms d’impressions.

---

© 2026 N. Hass. FilMaNH est un projet indépendant et n’est affilié à aucun fabricant d’imprimantes.
`;export{e as default};