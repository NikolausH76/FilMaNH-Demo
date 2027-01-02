var e=`# FilMaNH pour Android – Manuel

Avec l’app, FilMaNH vous suit à l’étagère et à l’imprimante\xA0: scanner, peser et charger des bobines, regarder
l’impression, déduire la consommation. Le téléphone travaille avec FilMaNH sur votre ordinateur ou votre station, de
manière chiffrée et uniquement sur votre réseau domestique. Vos données y restent aussi.

1. [Installation](#1-installation)
2. [Association](#2-association)
3. [Imprimantes](#3-imprimantes)
4. [Historique](#4-historique)
5. [Bobines](#5-bobines)
6. [Nouvelle bobine](#6-nouvelle-bobine)
7. [Scanner](#7-scanner)
8. [Ventes](#8-ventes)
9. [Réglages](#9-réglages)
10. [Widget](#10-widget)
11. [Questions fréquentes](#11-questions-fréquentes)

---

## 1. Installation

Il vous faut Android 9 ou plus récent.

1. Sur le téléphone, téléchargez
   **[FilMaNH-Android.apk](https://github.com/NikolausH76/FilMaNH/releases/latest/download/FilMaNH-Android.apk)**, ou
   scannez le code QR de la [page d’accueil](../README.md#download).
2. Ouvrez le fichier. La première fois, Android demande si le navigateur peut installer des apps. Autorisez-le.
3. Touchez **Installer**.

Mises à jour\xA0: installez le nouvel APK de la même façon. L’association et les réglages sont conservés. Quand il y a
une nouvelle version, **Nouvelle version de l’app … – touchez pour la télécharger** s’affiche en haut de l’app.

## 2. Association

<img src="images/android-start.png" width="240" alt="Démarrage">

FilMaNH doit tourner sur l’ordinateur ou la station, et le téléphone doit être sur le même Wi-Fi.

1. Sur l’ordinateur\xA0: **Réglages › Téléphone › Afficher le code QR**. Si c’est la station qui tient le stock, passez
   par elle\xA0: **Réglages › Ordinateurs et téléphones › Associer un téléphone**.
2. Sur le téléphone, touchez **Associer à l’ordinateur**, scannez le code et confirmez avec **Associer**. Android
   demande la première fois l’accès à l’appareil photo, autorisez-le. L’app Appareil photo fonctionne aussi.

Envie de regarder d’abord\xA0? **Essayer avec des données d’exemple** montre l’app avec des bobines inventées, sans aucun
ordinateur. Ce que vous y modifiez n’est pas enregistré.

## 3. Imprimantes

<p>
  <img src="images/android-drucker.png" width="240" alt="Imprimantes">
  <img src="images/android-slot.png" width="240" alt="Emplacement">
  <img src="images/android-live.png" width="240" alt="Image en direct">
  <img src="images/android-temperatur.png" width="240" alt="Température">
  <img src="images/android-kameras.png" width="240" alt="Caméras">
</p>

Vous voyez ici toutes les imprimantes, ce qu’elles impriment et le temps qu’il reste. En dessous se trouvent les
bobines de l’AMS, chacune dans sa couleur. L’emplacement chargé est mis en évidence. Des pointillés signifient\xA0: il y
a du filament, mais FilMaNH ne sait pas de quelle bobine il s’agit. Sur la Snapmaker U1, ce sont les quatre têtes
**T1** à **T4**.

- **Caméra\xA0:** ouvre l’**Image en direct**.
- **Caméras\xA0:** montre toutes les images à la fois, dès qu’il y a deux caméras.
- **Températures\xA0:** elles sont sous l’impression en cours. Touchez-les pour voir les courbes.
- **Ampoule\xA0:** allume et éteint l’éclairage intérieur.
- **Toucher un emplacement\xA0:** pour charger une bobine ou la retirer avec **L’emplacement est vide**. Les bobines qui
  conviennent sont en haut. Avec **Scanner une étiquette**, c’est encore plus rapide.
- **C’est réussi\xA0?** apparaît après une impression terminée. **Rebut** la compte comme ratée, sans réponse elle est
  considérée comme réussie.

Si l’imprimante signale autre chose que ce qui est enregistré, l’app demande **Quelle bobine est dedans\xA0?** Touchez
simplement la bonne réponse, p.\xA0ex. **C’est #…** ou **Oui, retirée**. Pour en savoir plus, voir [Comparaison avec
l’imprimante](README.md#comparaison-avec-limprimante).

**Pas de connexion ?** Touchez **Vérifier la connexion**. L’app vous indique la cause et la solution.

Si une impression n’est pas déduite, c’est indiqué tout en haut. Un toucher mène à l’[Historique](#4-historique).

### Plan d’impression

<p>
  <img src="images/android-druckplan.png" width="240" alt="Plan d’impression">
  <img src="images/android-druckplan-druck.png" width="240" alt="Impression planifiée">
</p>

**Plan d'impression**, sur la page des imprimantes, montre ce qui vient ensuite, quand ce serait terminé et si le
filament est chargé. La notification à la fin d’une impression vous annonce aussi la suivante.

Dans une impression, vous pouvez\xA0:

- la passer sur une autre imprimante avec **Imprimer sur**
- modifier **Quantité**, **Terminé avant** et **Peut tourner la nuit**
- la cocher avec **Marquer comme imprimé** ou la retirer

**+** note une impression sous un simple nom. Les fichiers d’impression s’ajoutent sur l’ordinateur ou sur la station.

### Modèles

<p>
  <img src="images/android-modelle.png" width="240" alt="Modèles">
  <img src="images/android-modell.png" width="240" alt="Modèle">
</p>

**Modèles**, sur la page des imprimantes, est votre catalogue de l’ordinateur, avec la durée d’impression, le poids et
le coût. **Favori** et **À imprimer** marquent un modèle, **Planifier** le met dans le plan d’impression. L’ajout et
le classement se font sur l’[ordinateur](README.md#11-modèles).

## 4. Historique

<p>
  <img src="images/android-verlauf.png" width="240" alt="Historique">
  <img src="images/android-druck.png" width="240" alt="Impression">
</p>

Toutes vos impressions, la plus récente en haut. **Non déduite** montre celles dont la consommation n’a pas encore été
retirée des bobines.

**Déduire\xA0:** ouvrez l’impression, touchez pour chaque filament **Choisir une bobine**, puis **Déduire**. Si le
fichier d’impression manque, **Saisir la consommation…** vous permet d’indiquer vous-même la bobine et les grammes. Si
l’issue de l’impression n’est pas claire, choisissez **Impression terminée** ou **Annulée…** avec la couche.

**Prendre une photo** et **Choisir une photo** ajoutent une image à l’impression. Touchez-la pour la voir en grand ou
la supprimer.

### Projets

<p>
  <img src="images/android-projekte.png" width="240" alt="Projets">
  <img src="images/android-projekt.png" width="240" alt="Projet">
</p>

**Projets**, en haut de l’historique, réunit les impressions qui vont ensemble, avec les coûts, le prix de vente et
les photos. **+** en crée un.

- **Ajouter des impressions\xA0:** touchez les impressions, puis **Ajouter** en haut. La × en retire une.
- **Ajouter une pièce achetée\xA0:** vis, LED et tout ce qu’il faut encore, avec quantité, prix et photo.
- **Modifier\xA0:** nom, client et remarque, ainsi que **Temps de travail**, **Pièces** et **Marge** pour le prix de
  vente.
- **Clôturer** et **Supprimer le projet** se trouvent sous **Plus** (…). Les impressions sont conservées.

La formation du prix est expliquée sous [Projets](README.md#10-projets) dans le manuel pour l’ordinateur.

## 5. Bobines

<p>
  <img src="images/android-spulen.png" width="240" alt="Bobines">
  <img src="images/android-spule.png" width="240" alt="Bobine">
  <img src="images/android-spule-aktionen.png" width="240" alt="Bobine\xA0: actions">
</p>

Tout votre stock. En haut, vous cherchez par numéro, marque, couleur ou matériau, en dessous vous filtrez, p.\xA0ex.
**Presque vide** ou **Sans étiquette**. L’icône à côté de **bobines** trie par numéro, reste ou marque.

**Plusieurs à la fois :** Appuyez longuement sur une bobine, puis touchez les autres. Sous **Modifier** se trouvent le
lieu de stockage, les étiquettes, le séchage, les infos d’achat et l’archivage.

Une bobine montre le reste, le lieu, le prix et chaque mouvement. Voici ce que vous pouvez y faire\xA0:

- **Placer dans un emplacement\xA0:** choisir l’imprimante et l’emplacement.
- **Prendre une photo\xA0:** vaut pour toutes les bobines de ce filament.
- **Séchée aujourd’hui\xA0:** remet à zéro le rappel de séchage.
- **Autre bobine identique\xA0:** pour la prochaine bobine du même type.
- **Imprimer l’étiquette\xA0:** sur l’imprimante configurée sur l’ordinateur ou la station. Sous **Sans étiquette**, vous
  imprimez d’un coup toutes celles qui manquent.
- **Scanner un EAN\xA0:** retient le code-barres, pour que l’app reconnaisse la prochaine bobine.
- **Archiver\xA0:** pour les bobines vides. **Désarchiver** revient en arrière.
- **Supprimer…\xA0:** pour les bobines créées par erreur, tant qu’aucune impression n’en a été déduite.

Avec les étoiles, vous notez le filament. Toucher de nouveau la même étoile efface la note.

### Peser

<img src="images/android-wiegen.png" width="240" alt="Peser">

Posez le filament avec sa bobine sur la balance, saisissez le poids, c’est fait. FilMaNH soustrait le poids à vide.
S’il n’en connaît pas, saisissez-le d’abord sous **Modifier**, à **Bobine vide**.

### Modifier

<img src="images/android-bearbeiten.png" width="240" alt="Modifier">

**Modifier**, en haut à droite, ouvre toutes les informations. La marque, la désignation, le matériau, la couleur et
le stock minimum valent pour toutes les bobines de ce type, le reste seulement pour celle-ci. Vous choisissez la
couleur dans la bibliothèque de couleurs ou la saisissez comme valeur de couleur (#RRGGBB), **+** en ajoute d’autres
pour les filaments dégradés.

Si vous changez le prix d’une bobine avec laquelle vous avez déjà imprimé, **Recalculer le coût des impressions
passées avec le nouveau prix** recalcule les anciennes impressions.

### Achats

<img src="images/android-einkauf.png" width="240" alt="Achats">

Le panier au-dessus de la liste montre ce que vous devriez racheter\xA0: ce qui est sous le stock minimum, ce qui sera
épuisé dans les quatre prochaines semaines et ce qui est presque vide. **Partager** transmet la liste. Elle fonctionne
aussi sans connexion, pratique en magasin.

### Étiquettes NFC

<img src="images/android-aufkleber.png" width="240" alt="Écrire l’étiquette">

Avec une étiquette NFC sur la bobine, il suffit d’en approcher le téléphone. L’antenne se trouve le plus souvent au
milieu du dos. Si le NFC est désactivé, l’app propose **Activer**.

- **Écrire\xA0:** touchez **Écrire l’étiquette** dans la bobine et tenez l’étiquette contre le téléphone jusqu’à ce que
  **Étiquette écrite** s’affiche.
- **Lire\xA0:** sous **Scanner**, approchez le téléphone de l’étiquette. Cela marche même quand l’app est fermée, il faut
  seulement que le téléphone soit déverrouillé.
- **Étiquette inconnue\xA0:** l’app montre ce qu’elle contient et demande **Quelle bobine est-ce\xA0?** Un toucher
  l’attribue.
- **Bobines avec puce d’usine\xA0:** certains fabricants, p. ex. Prusament, posent une puce au format ouvert
  OpenPrintTag. Si la bobine n’est pas encore dans votre stock, **Créer une bobine** l’ajoute avec la couleur, le
  poids net, le poids à vide et l’EAN de la puce.
- **Retirer\xA0:** touchez l’identifiant de l’étiquette dans la bobine, puis **Retirer**.

Il vous faut des étiquettes de type NTAG215 ou plus grandes. FilMaNH écrit au format ouvert OpenSpool, que d’autres
programmes lisent aussi. Une bobine peut avoir plusieurs étiquettes, p.\xA0ex. une de chaque côté.

## 6. Nouvelle bobine

<p>
  <img src="images/android-neue-spule.png" width="240" alt="Nouvelle bobine">
  <img src="images/android-farbe.png" width="240" alt="Couleur">
</p>

Touchez **+** en bas à droite de la liste des bobines et cherchez votre filament. En haut figurent ceux que vous avez
déjà eus, en dessous le catalogue. S’il n’est nulle part, prenez **Filament personnalisé**. Le prix, le lieu de
stockage et tout le reste sont facultatifs. Puis **Créer**.

**Numéro\xA0:** laissé vide, FilMaNH prend le suivant. Si vous avez votre propre système, saisissez-le vous-même, y
compris celui d’une bobine vide et archivée. Avec plusieurs bobines, il vaut pour la première.

Juste après, vous pouvez **Écrire l’étiquette** NFC ou **Imprimer l’étiquette**, avec plusieurs bobines une étiquette
NFC après l’autre.

## 7. Scanner

Visez avec l’appareil photo, l’app fait le reste. **Scanner** reconnaît\xA0:

- **Étiquette d’une bobine\xA0:** l’ouvre.
- **Code-barres (EAN)** sur la bobine ou le carton\xA0: montre vos bobines correspondantes ou en crée une nouvelle. Si
  vous préférez taper sur le grand écran, prenez **Continuer sur l’ordinateur**.
- **Étiquette d’un article\xA0:** ouvre l’[article](#articles) avec son stock et son emplacement.
- **Lien vers une boutique\xA0:** **Envoyer à l’ordinateur** y ouvre **Nouvelle bobine**, et FilMaNH lit le nom et le
  prix sur la page.
- **Étiquette NFC\xA0:** voir [Étiquettes NFC](#étiquettes-nfc).
- **Code d’association\xA0:** associe à l’ordinateur.

## 8. Ventes

<p>
  <img src="images/android-verkauf.png" width="240" alt="Ventes">
  <img src="images/android-rechnung.png" width="240" alt="Facture">
</p>

**Ventes** apparaît dès que cette partie est configurée sur l’ordinateur ou que vous avez des articles avec stock. En
haut figure ce qui est en attente, en retard et à relancer.

Une facture montre son PDF et ce qui manque encore. **Partager …** la transmet, la facture électronique est déjà
dedans. **Enregistrer un paiement** propose le montant en attente et, pendant le délai d’escompte, aussi le montant
réduit. Émettre, relancer et annuler ne se fait que sur l’ordinateur.

### Commandes

<p>
  <img src="images/android-auftraege.png" width="240" alt="Commandes">
  <img src="images/android-auftrag.png" width="240" alt="Commande">
</p>

Les commandes en cours par date de livraison, celles qui sont dépassées en rouge. La barre montre la part livrée, le
symbole d’imprimante signale qu’une impression est en cours.

Dans la commande, vous voyez la fabrication, les lignes, le stock et les documents, et vous appelez directement
l’**Interlocuteur**. Le drapeau en haut fixe le **Statut** à la main. **Statut selon les documents** le laisse de
nouveau suivre tout seul. La création et la rédaction des documents se font sur l’ordinateur.

Sous **Finitions**, vous cochez les étapes : le cercle vaut pour toutes les pièces, un toucher sur le nombre n’en
saisit qu’une partie. Les étapes se fixent sur l’ordinateur.

### Articles

<p>
  <img src="images/android-artikel-liste.png" width="240" alt="Articles">
  <img src="images/android-artikel.png" width="240" alt="Un article avec stock">
</p>

Combien en reste-t-il sur l’étagère\xA0? Scannez l’étiquette ou cherchez l’article dans la liste.

- **Mettre en stock** et **Prélever\xA0:** choisissez la quantité avec **−** et **+**, puis touchez le bouton.
  **Annuler** revient en arrière.
- **Compter\xA0:** fixe le stock à la quantité comptée.
- **Emplacement\xA0:** touchez-le pour le modifier.
- **À réimprimer\xA0:** montre si le filament suffit. **Planifier** met l’impression dans le [plan
  d’impression](#plan-dimpression).

Les nouveaux articles se créent sur l’ordinateur.

### Clients et relances

<p>
  <img src="images/android-kunde.png" width="240" alt="Client">
  <img src="images/android-wiedervorlagen.png" width="240" alt="Relances">
</p>

**Clients** contient l’adresse, les interlocuteurs, le chiffre d’affaires et les montants en attente. **Appeler**,
**E-mail** et **Plan** y mènent directement. Après un appel passé depuis la fiche, l’app vous propose de le noter.

**Noter une activité** consigne un appel, un e-mail, un rendez-vous ou une **Relance** de suivi, qui vous rappelle le
client un jour précis.

**Relances** les réunit pour tous les clients, **À traiter** et **Plus tard**. Le cercle en coche une. Par erreur\xA0?
Dans la fiche, vous la faites revenir avec la coche à côté (**Rouvrir**).

**Ajouter au calendrier** inscrit les relances, les dates de livraison et les échéances de factures dans le calendrier
de votre téléphone. Vous y confirmez l’entrée, FilMaNH ne lit pas votre calendrier. Si une date change, touchez à
nouveau et supprimez l’ancienne entrée.

## 9. Réglages

<img src="images/android-einstellungen.png" width="240" alt="Réglages">

La roue dentée en haut à droite.

- **Apparence\xA0:** système, clair ou sombre, **Image de fond** activée ou désactivée.
- **Langue\xA0:** sept au choix. Un toucher ouvre les réglages d’Android.
- **Ordinateur\xA0:** connexion et version. **Associer à nouveau** change d’ordinateur, **Dissocier** supprime
  l’association.
- **Notifications\xA0:** pendant une impression, vous voyez la progression et la fin. Quand elle est terminée, vous
  répondez dans la notification par **Bien** ou **Rebut**. S’y ajoutent les incidents avec leur raison, **Pause
  imminente** et tout ce que vous activez pour le téléphone sur l’ordinateur, sous Réglages › **Notifications**.
- **Notifications même quand l’app est fermée\xA0:** Désactivé par défaut. Une fois activé, elles arrivent aussitôt via
  l’app libre ntfy\xA0: installez-la, copiez le sujet, touchez **+** dans ntfy et collez-le. Seuls le nom de l’imprimante
  et l’événement sont envoyés, pour les bobines aussi le numéro et le filament, jamais le nom de l’impression, via
  ntfy.sh. **Bien** et **Rebut** n’y sont pas proposés. Le réglage vaut pour tous les téléphones reliés à cet
  ordinateur.
- **Manuel**, **Signaler un problème** et **Soutenir FilMaNH** (Ko-fi).

## 10. Widget

Le widget **Impressions** montre jusqu’à trois impressions en cours avec leur progression et leur fin sur l’écran
d’accueil. Maintenez le doigt sur un endroit libre, puis **Widgets** › **FilMaNH** › **Impressions**.

Android le met à jour toutes les 30 minutes environ. Si vous ouvrez l’app, il est aussitôt à jour. Sans connexion, il
affiche le dernier état avec son heure.

## 11. Questions fréquentes

**«\xA0Ordinateur injoignable\xA0»\xA0?** FilMaNH tourne-t-il, et le téléphone est-il sur le même Wi-Fi\xA0? Jusqu’au retour de la
connexion, l’app affiche le dernier état.

**PC Windows\xA0?** Le pare-feu bloque souvent. Sur l’ordinateur, sous **Réglages › Téléphone**, cliquez sur
**Autoriser** à côté de **Pare-feu Windows**.

**«\xA0L’app et FilMaNH sur l’ordinateur ne correspondent pas\xA0»\xA0?** Mettez les deux à la dernière version.

**Est-ce que ça marche hors de chez moi\xA0?** Non. L’app ne parle à l’ordinateur que sur votre réseau domestique, rien ne
part sur Internet. Seules les notifications via ntfy vous parviennent aussi à l’extérieur, si vous l’activez.

**Pourquoi pas sur Google Play\xA0?** L’app arrive d’abord sous forme de fichier à installer. Google Play est prévu.

**Pas de notification «\xA0Impression terminée\xA0»\xA0?** Android arrête l’affichage après six heures par jour au plus et
quand il ferme l’app. Ouvrez-la, et cela reprend.

**Plusieurs téléphones\xA0?** Oui, chacun est associé séparément.
`;export{e as default};