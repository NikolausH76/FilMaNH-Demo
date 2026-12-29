var e=`# FilMaNH Station – Manuel

La FilMaNH Station se place à côté de vos imprimantes\xA0: un écran tactile, avec si vous le souhaitez une balance, une
imprimante d’étiquettes et un lecteur NFC. Elle fonctionne seule ou avec FilMaNH sur l’ordinateur. L’image, le boîtier
et la liste des pièces se trouvent sous [FilMaNH-Station](https://github.com/NikolausH76/FilMaNH-Station).

1. [Modes de fonctionnement](#1-modes-de-fonctionnement)
2. [Démarrage](#2-démarrage)
3. [Peser et bobines](#3-peser-et-bobines)
4. [Imprimantes](#4-imprimantes)
5. [Historique, modèles et statistiques](#5-historique-modèles-et-statistiques)
6. [Projets et ventes](#6-projets-et-ventes)
7. [Réglages](#7-réglages)
8. [Clé USB](#8-clé-usb)
9. [Uniquement sur l’ordinateur](#9-uniquement-sur-lordinateur)

---

## 1. Modes de fonctionnement

Lors de la configuration, vous décidez qui tient le stock\xA0:

- **Cette station\xA0:** elle se connecte elle-même aux imprimantes et déduit chaque impression. Vous n’avez pas besoin
  d’ordinateur, et il peut rester éteint.
- **Ordinateur\xA0:** FilMaNH sur l’ordinateur tient le stock, la station l’affiche et le modifie. Activez pour cela sur
  l’ordinateur, sous Réglages › Station, **Autoriser la station**, choisissez l’ordinateur sur la station et confirmez
  le code.

Vous pouvez changer plus tard dans les **Réglages** sous **Ordinateurs et téléphones** › **Appareil principal**. Si la
station tient le stock, vous pouvez quand même utiliser FilMaNH sur l’ordinateur comme d’habitude, voir [La station
comme appareil principal](README.md#la-station-comme-appareil-principal).

### Sans écran

La station fonctionne aussi sans écran. Elle tient alors le stock, et vous la commandez avec FilMaNH sur l’ordinateur
(à partir de la version 2.1.5).

1. Écrivez l’image sur la carte SD, branchez le câble réseau et l’alimentation, puis attendez quelques minutes.
2. Dans FilMaNH, cliquez sous Réglages › Station sur **Rechercher une station**. Elle s’y appelle **nouvelle, sans
   écran**. Si elle n’apparaît pas, saisissez son **Adresse IP** indiquée par le routeur.
3. Cliquez sur **Configurer**, puis sur **Transférer**.
4. Si vous voulez le Wi-Fi, choisissez-le là avec **Choisir le Wi-Fi …**, puis débranchez le câble.

Une nouvelle station n’accepte que le premier ordinateur, configurez-la donc dès que vous l’avez branchée.

**Ordinateur perdu\xA0?** Créez sur la carte SD, dans le lecteur \`bootfs\`, un fichier vide \`filmanh-neu-koppeln\` et
démarrez la station. Elle accepte alors une fois un nouvel ordinateur. Ses données restent.

La balance, l’imprimante d’étiquettes et le lecteur NFC branchés à la station ont besoin d’un écran. Si vous en
branchez un plus tard, l’interface démarre d’elle-même.

## 2. Démarrage

D’ici, vous allez partout\xA0: **Imprimantes**, **Plan d'impression**, **Bobines**, **Peser**, **Nouvelle bobine**,
**Étiquette**, **Historique**, **Modèles**, **Projets**, **Statistiques**, **Ventes** et **Aide**. **Ventes** apparaît
dès que cette partie est configurée sur l’ordinateur.

**… à faire** rassemble ce qui vous attend\xA0: impressions sans bobine, écarts dans l’AMS, maintenance à faire ou
filament à sécher.

En haut, vous voyez la balance et l’imprimante d’étiquettes quand elles sont branchées. Le point représente
l’ordinateur associé\xA0: vert s’il est connecté, rouge sinon. Tout à droite se trouve le bouton d’arrêt. **Éteignez
toujours la station à cet endroit** avant de la débrancher.

**Personnaliser l’écran d’accueil\xA0:** appuyez longuement sur une tuile. Vous pouvez alors déplacer les tuiles, les
masquer avec le moins et les reprendre en bas. Votre propre logo peut remplacer l’inscription en haut, voir
[Réglages](#7-réglages).

**Écran de veille\xA0:** après trois minutes sans contact, la station affiche l’heure, la météo et les impressions en
cours. Le modèle grandit au fil de l’impression. Le paysage à l’arrière-plan suit la vraie météo, l’heure du jour et
les saisons. Le soir, la lumière s’allume dans la maison, à 23\xA0h\xA030 elle s’éteint. Les jours de fête, il se passe
quelque chose dehors, selon votre pays\xA0: feu d’artifice à la Saint-Sylvestre, lapin à Pâques, citrouilles à Halloween
et bien d’autres choses. Sous la date, vous voyez combien de mètres de filament il vous manque encore jusqu’au
quartier général 49504. Tout ce que vous avez imprimé compte. De nombreux jours s’affiche aussi, en alternance, ce que
l’on fête quelque part dans le monde. En bas à droite figurent la charge et la température du Raspberry Pi ainsi que
l’espace libre sur la carte et la clé USB.

Si rien ne s’imprime, l’écran s’éteint au bout d’une heure. Un toucher le réveille. L’enregistrement continue tout le
temps.

## 3. Peser et bobines

- **Peser\xA0:** posez la bobine, scannez-la ou prenez-la avec **Choisir une bobine**, puis **Appliquer**. La station
  soustrait elle-même le poids à vide. Sans balance, touchez le poids et saisissez-le.
- **Nouvelle bobine\xA0:** depuis le catalogue, par code-barres ou par lien de boutique. Avec **Entamée**, le poids vient
  de la balance ou de votre saisie. Si la couleur manque au catalogue, touchez **Autre couleur**.
- **Étiquette\xA0:** imprime l’étiquette d’une bobine, avec **Reste** aussi ce qu’il y a encore dessus.
- **Bobines\xA0:** tout votre stock avec une recherche et des filtres. Dans une bobine, vous pouvez la modifier, la marquer
  comme séchée, l’archiver ou la supprimer. Avec **Sélectionner**, vous en modifiez plusieurs à la fois : lieu de
  stockage, étiquettes, séchage, archive, boutique et prix.

### Lecteur NFC

Avec un lecteur NFC, la station reconnaît une bobine dès que vous l’approchez. Il vous faut le module PN532 (V3) et
quatre câbles\xA0:

1. Sur le module, mettez l’interrupteur 1 sur ON et l’interrupteur 2 sur OFF (I²C).
2. Éteignez la station et débranchez-la.
3. Branchez les câbles sur les broches du Raspberry Pi\xA0:

   | PN532 | Raspberry Pi |
   |---|---|
   | VCC | Broche 1 (3,3 V, pas 5 V) |
   | SDA | Broche 3 |
   | SCL | Broche 5 |
   | GND | Broche 9 |

4. Allumez la station et mettez dans les **Réglages**, sous **Système**, le **Lecteur NFC** sur **Activé**. En dessous
   s’affiche alors **connecté**.

Le Raspberry Pi Touch Display 2 trouve sa place à côté\xA0: son câble d’alimentation va sur la rangée extérieure, le
rouge sur la broche 2, le noir sur la broche 6. Si **Le lecteur NFC est bloqué** s’affiche un jour, éteignez la
station et débranchez-la un instant. Si cela ne suffit pas, vérifiez les câbles.

**Pour l’utiliser\xA0:**

- **Lire\xA0:** approchez l’étiquette, la bobine s’ouvre. Pour la pesée et l’étiquette à imprimer, elle est aussitôt
  sélectionnée.
- **Écrire\xA0:** touchez **NFC** dans la bobine et approchez l’étiquette jusqu’à ce que **Étiquette écrite** s’affiche.
  Il faut une NTAG215 ou plus grande. Vous pouvez ensuite en écrire une deuxième pour l’autre côté. **Créer et écrire
  NFC** fait les deux d’un coup.
- **Étiquette inconnue\xA0:** touchez la bonne bobine sous **Quelle bobine est-ce\xA0?**
- **Les bobines d’origine de Bambu Lab et de Snapmaker** ont déjà une puce. Touchez **Nouvelle bobine** et **NFC**,
  puis approchez-la, d’abord un côté, puis l’autre. Le fabricant, le matériau, la couleur et le poids net viennent de
  la puce.
- **Retirer une étiquette\xA0:** touchez le crayon dans la bobine, puis deux fois l’identifiant de l’étiquette.

Une Snapmaker U1 avec le firmware Extended reconnaît aussi les bobines Bambu\xA0: si la station connaît les deux côtés,
elles arrivent d’elles-mêmes dans la bonne tête. L’AMS de Bambu Lab, lui, ne reconnaît que ses propres puces, pas les
étiquettes.

Prusament et les autres bobines avec OpenPrintTag portent un autre type de puce, que ce module ne peut pas lire.
Utilisez alors votre téléphone.

Si l’ordinateur tient le stock, il lui faut FilMaNH 2.1.1 ou plus récent pour le NFC.

## 4. Imprimantes

L’imprimante choisie s’affiche en grand à gauche, avec l’impression en cours, le temps restant et les bobines de l’AMS.
À droite, vous passez aux autres. **Afficher toutes les imprimantes** montre toutes les images en direct côte à côte.
Vos propres caméras y figurent aussi.

- **Image en direct\xA0:** ce que voit la caméra. Sur certaines marques, la station l’allume pour cela, puis l’éteint.
- **Température\xA0:** pendant l’impression, vous voyez la buse, le plateau et l’enceinte. Touchez-les pour voir les
  courbes.
- **C’est réussi\xA0?** La station le demande après une impression terminée. **Rebut** la compte comme ratée, sans réponse
  elle est considérée comme réussie.
- **Détails\xA0:** les emplacements, l’éclairage intérieur, le stockage, la maintenance et les réglages de l’imprimante.
- **Pas de connexion ?** Sous **Détails**, vous voyez la cause et la solution. Vous y saisissez aussi un nouveau code
  d’accès.
- **Vérifier un fichier d’impression\xA0:** le filament suffit-il, et combien coûte l’impression\xA0? Le fichier vient de
  l’ordinateur ou de la clé USB.

**Avec les doigts\xA0:** deux doigts agrandissent chaque page, aussi l’image en direct, un doigt la déplace ensuite.
Toucher deux fois rapproche, puis éloigne de nouveau. Dans la vue 3D, un doigt tourne le modèle, deux doigts zooment
et déplacent.

La consommation est déduite toute seule après chaque impression. Si la station ne trouve aucune bobine qui convient,
l’impression vous attend dans l’historique sous **À traiter**.

Le manuel pour l’ordinateur indique quelles imprimantes fonctionnent et ce qu’il faut y régler, sous [Snapmaker
U1](README.md#snapmaker-u1) et [Autres imprimantes](README.md#autres-imprimantes-expérimental).

### Plan d’impression

**Plan d'impression** montre pour chaque imprimante ce qui vient ensuite et si le filament est déjà chargé. **Toutes**
montre le plan entier.

**Planifier une impression** commence par le fichier d’impression, puis vous choisissez **Quantité**, **Terminé
avant** et **Commande**. **Noter** enregistre d’abord une impression sous un simple nom. Touchez une impression pour
la passer sur une autre imprimante, la cocher ou la modifier. La répartition est expliquée sous [Plan
d’impression](README.md#8-plan-dimpression).

## 5. Historique, modèles et statistiques

- **Historique\xA0:** **À traiter** montre ce qui n’est pas encore déduit, **Toutes** le reste, avec une recherche et des
  filtres. **CSV** va sur la clé USB.
- **Modèles\xA0:** votre [catalogue de modèles](README.md#11-modèles) avec la durée d’impression, le poids et le coût.
  Vous pouvez marquer des modèles et les mettre dans le plan d’impression avec **Planifier**. Si un modèle a des
  erreurs, c’est indiqué, p.\xA0ex. **3 trous**. L’ajout, le classement et la réparation se font sur l’ordinateur.
- **Statistiques\xA0:** les coûts par mois, où va l’argent, les couleurs, les impressions ratées et plus encore. Touchez
  un mois pour le voir jour par jour.

## 6. Projets et ventes

Vous pouvez créer des **Projets** ici, y saisir le temps de travail, le nombre de pièces et la marge, et les clôturer.

**Ventes** montre ce qui est en cours\xA0:

- **Commandes** par date de livraison, avec la fabrication, l’état des livraisons et ce qui est en stock
- **Factures** avec les montants en attente et en retard. **Enregistrer un paiement** se fait ici, le PDF va sur la
  clé USB.
- **Devis**, **Clients** avec leurs **Relances** de suivi et **Chiffre d’affaires**
- **Articles** avec leur stock et leur emplacement

Si la commande a des **Finitions**, **Cocher** ouvre les étapes en grand : **Toutes** coche le tout, **+** et **−**
comptent pièce par pièce. Les étapes se fixent sur l’ordinateur.

### Articles

Touchez Ventes › **Articles** ou scannez l’étiquette sur l’étagère. Avec **Mettre en stock** et **Prélever**, vous
modifiez le stock, avec **Compter**, vous le fixez à la quantité comptée. **Annuler** dans l’**Historique** revient
sur un mouvement. **Emplacement** et **Stock minimum** se modifient d’un toucher, **Étiquette** en imprime une.

Quand le stock devient bas, l’article figure sous **À réimprimer**. **Planifier** met l’impression dans le plan
d’impression. Les nouveaux articles se créent sur l’ordinateur, où vous les associez aussi à leur fichier
d’impression, voir [Stock et emplacement](README.md#stock-et-emplacement).

## 7. Réglages

À gauche figurent les rubriques, à droite vous réglez\xA0:

- **Imprimantes\xA0:** les ajouter et les régler, ainsi que vos caméras réseau.
- **Notifications\xA0:** pour chaque événement, si l’ordinateur et le téléphone préviennent, et **Même quand l’app du
  téléphone est fermée** via ntfy. Voir [Notifications](README.md#notifications).
- **Affichage et météo\xA0:** l’écran d’accueil, votre logo, clair ou sombre, **Couleurs** vives ou neutres, **Aspect de
  la bobine** d’origine ou transparente, la luminosité (Touch Display 2) et **Pivoter l’écran de 180°**. Pour l’écran
  de veille\xA0: votre lieu pour la météo (données d’Open-Meteo.com), l’animation et le délai pour **Écran éteint**, si
  vous le souhaitez **Aussi pendant l’impression**.
- **Sons\xA0:** pour «\xA0terminée\xA0» et «\xA0erreur\xA0», aussi les vôtres depuis la clé USB.
- **Coûts** et **Suivi\xA0:** valent sur l’appareil principal. Sous **Suivi** se trouvent aussi les **Heures de repos**
  et le **Temps de changement** du plan d’impression.
- **Imprimante d’étiquettes\xA0:** une Brother QL en USB ou une autre, par exemple une Dymo LabelWriter, une Zebra ou une
  imprimante du réseau. Pour les planches, **Commencer à l’étiquette** fixe le point de départ.
- **Ordinateurs et téléphones\xA0:** l’**Appareil principal**, les appareils associés et **Associer un téléphone**. Sous
  **Fichiers d’impression de l’ordinateur**, vous associez un ordinateur qui envoie à la station les fichiers de Bambu
  Studio et d’OrcaSlicer. Si FilMaNH y est déjà connecté à la station, il le fait de lui-même.
- **Données\xA0:** **Sauvegardes**, **Export et import**, **Spoolman** et le **Catalogue** de filaments.
- **Système\xA0:** Wi-Fi, pays et heure, langue, **Lecteur NFC**, mises à jour, **Redémarrer** et **Éteindre**.

Votre logo (PNG, JPG, WebP ou SVG) vient **Depuis une clé USB** ou de FilMaNH sur l’ordinateur, sous Réglages ›
Station. Depuis l’ordinateur, ce n’est possible que si la station est l’appareil principal.

## 8. Clé USB

Tout ce que la station écrit sur une clé arrive dans le dossier \`FilMaNH-Station\`\xA0: les sauvegardes, l’export,
les bobines et l’historique (CSV), les documents (PDF) et le diagnostic pour signaler un problème.

Elle peut lire sur la clé des fichiers d’impression à vérifier, des listes de bobines (CSV), vos propres sons, votre
logo et, si elle est l’appareil principal, un export. Une liste de bobines s’importe sous Réglages › Données › **Export
et import**, avec le même aperçu et la même attribution des colonnes que dans FilMaNH sur l’ordinateur.

## 9. Uniquement sur l’ordinateur

Certaines choses demandent un clavier et de la place. Elles ne se font donc qu’avec FilMaNH sur l’ordinateur\xA0:

- écrire des devis et des factures, relancer, annuler
- créer et modifier des clients, des articles et des commandes
- les dépenses, les factures récurrentes, la fiscalité, les archives et DATEV
- configurer l’entreprise et le papier à en-tête
- ajouter des modèles, les réparer et les ouvrir dans le slicer

Si vous touchez un de ces boutons sur la station, elle vous dit où continuer. Si vous n’avez pas encore FilMaNH sur un
ordinateur, elle affiche un code QR pour le télécharger gratuitement pour Mac et Windows.
`;export{e as default};