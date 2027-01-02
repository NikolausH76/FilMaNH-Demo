var e=`# FilMaNH – Handleiding

FilMaNH weet hoeveel filament er op je spoelen zit. Na elke print trekt het vanzelf af wat er is verbruikt. Het
programma draait op je eigen computer, zonder account en zonder cloud.

Nieuw hier? De [Snelstart](#snelstart) is genoeg om te beginnen. De rest zoek je op wanneer je het nodig hebt.

- [Snelstart](#snelstart)

1. [Installatie](#1-installatie)
2. [Eerste configuratie](#2-eerste-configuratie)
3. [Zo werkt FilMaNH](#3-zo-werkt-filmanh)
4. [Overzicht](#4-overzicht)
5. [Spoelen](#5-spoelen)
6. [Printers](#6-printers)
7. [Printbestand controleren](#7-printbestand-controleren)
8. [Printplan](#8-printplan)
9. [Geschiedenis](#9-geschiedenis)
10. [Projecten](#10-projecten)
11. [Modellen](#11-modellen)
12. [Statistieken](#12-statistieken)
13. [Inkoop](#13-inkoop)
14. [Verkoop](#14-verkoop)
15. [Instellingen](#15-instellingen)
16. [Op de achtergrond](#16-op-de-achtergrond)
17. [Toetsenbord en scanner](#17-toetsenbord-en-scanner)
18. [Gegevens en privacy](#18-gegevens-en-privacy)
19. [Veelgestelde vragen](#19-veelgestelde-vragen)

---

## Snelstart

In vijf stappen naar je eerste print die zichzelf afboekt:

1. **Installeren en starten.** Printers en computer moeten in hetzelfde netwerk zitten. Meer daarover onder
   [Installatie](#1-installatie).
2. **Printers toevoegen.** FilMaNH zoekt ze bij de eerste start zelf. Je bevestigt ze één voor één.
3. **Spoelen invoeren.** Bambu-spoelen met RFID herkent FilMaNH zodra je ze plaatst. Voor alle andere klik je op
   **Nieuwe spoel** en typ je bijvoorbeeld “sunlu petg wit”. De rest vult de catalogus in.
4. **Spoel toewijzen.** Klik bij de printer op de sleuf en kies welke spoel erin zit.
5. **Printen zoals altijd.** Is de print klaar, dan is het verbruik al afgeboekt.

Meer hoef je niet in te stellen. Laat FilMaNH het liefst op de achtergrond draaien, dan mist het geen enkele print.
Word je liever rondgeleid, start dan de **Rondleiding**: bij de eerste start of later onder Instellingen › **Help**.

**En daarna?**

| Ik wil … | Hier staat het |
|---|---|
| weten of het filament genoeg is voor een print | [Printbestand controleren](#7-printbestand-controleren) |
| zien wat een print heeft gekost | [Geschiedenis](#9-geschiedenis) en [Kosten](#kosten) |
| meerdere prints inplannen | [Printplan](#8-printplan) |
| precies weten wat er op voorraad is | [Wegen](#wegen) |
| etiketten of NFC-stickers op de spoelen plakken | [Etiketten](#etiketten) |
| mijn 3D-modellen ordenen | [Modellen](#11-modellen) |
| mijn telefoon gebruiken | [iPhone](iphone.md) en [Android](android.md) |
| facturen schrijven | [Verkoop](#14-verkoop) |
| weten wat er misgaat | [Veelgestelde vragen](#19-veelgestelde-vragen) |

## 1. Installatie

De nieuwste versie staat op GitHub onder [Releases](https://github.com/NikolausH76/FilMaNH/releases/latest).

**Mac** (Apple Silicon en Intel): open \`FilMaNH….dmg\` en sleep FilMaNH naar de map “Programma’s”. Bij de
eerste start vraagt macOS of je de app van internet wilt openen. Apple heeft hem gecontroleerd, je kunt gerust akkoord
gaan.

Start FilMaNH niet rechtstreeks vanuit de DMG, want daar werken updates niet. Is het toch gebeurd, dan helpt in het
overzicht de knop **Naar Programma’s verplaatsen**.

**Windows 10 en 11** (64-bit): start \`FilMaNH….exe\`. Meldt Windows “Windows heeft uw pc beschermd”, klik
dan op **Meer informatie** en daarna op **Toch uitvoeren**. Beheerdersrechten heb je niet nodig.

**Op de printer** hoef je bij Bambu Lab en de Snapmaker U1 niets te wijzigen. Anycubic, de Elegoo Centauri Carbon 2 en
meestal ook Flashforge hebben de LAN-modus nodig, zie [Andere printers](#andere-printers-experimenteel).

**Firewall:** zit er een tussen je computer en een Bambu-printer, dan moeten deze poorten openstaan: 8883 (status),
990 (printbestanden) en voor de camera 322 (video) of 6000 (losse beelden).

## 2. Eerste configuratie

Bij de eerste start biedt FilMaNH je een **Rondleiding** aan. Die stelt alles samen met je in en laat daarna elk
onderdeel zien. De plek waar het om gaat krijgt een kader en een stem geeft uitleg in het Duits of Engels. Met de
luidspreker zet je de stem uit, met de pijltjestoetsen blader je en Esc beëindigt de rondleiding.

Dan zoekt FilMaNH de printers in je netwerk en vraagt bij elke printer of die erbij hoort.

![Printer gevonden](images/02-setup-suche.png)

- **Toegangscode:** die haalt FilMaNH uit Bambu Studio of OrcaSlicer als een van beide op de computer is ingesteld.
  Anders staat hij op de printer onder **Instellingen › WLAN**.
- **Wachtwoord** (alleen Prusa): staat op de printer onder **Instellingen › Netwerk › PrusaLink**.
- **Aankoopprijs:** niet verplicht. Hiermee rekent FilMaNH de slijtage van de printer mee in de kosten.
- **Geen printer gevonden?** Misschien zit hij in een ander netwerk, bijvoorbeeld dat voor smarthome-apparaten. Voer
  dan dat netwerk in, bijv. \`192.168.2\`, of meteen het IP-adres van de printer.

Staan er al prints op de SD-kaart, dan bepaal jij wat ermee gebeurt:

![Prints op de SD-kaart](images/03-setup-karte.png)

- **Vanaf nu beginnen:** de oude prints blijven buiten beschouwing.
- **Eerdere prints in de geschiedenis opnemen:** je ziet ze in de geschiedenis en onder Modellen. Er wordt niets van
  de spoelen afgeboekt en in de statistieken tellen ze niet mee.

Tot slot vraagt FilMaNH naar de **Stroomprijs** en of het moet **Starten bij inloggen**. Zeg het liefst ja, dan mist
het geen enkele print.

Geen tijd? **Later instellen** slaat alles over. Je kunt het alsnog doen onder Instellingen › Printers.

## 3. Zo werkt FilMaNH

**Elke spoel heeft een nummer**, #001, #002 enzovoort, en een rest. Zit hij in de AMS of op de externe houder, dan is
hij aan die sleuf toegewezen. Bambu-spoelen met RFID wijst FilMaNH zelf toe. Bij alle andere vraagt het één keer welke
spoel het is.

**Na elke print wordt afgeboekt.** FilMaNH leest in het printbestand hoeveel er uit welke sleuf is verbruikt en trekt
dat van de spoel af. Het spoelen bij een kleurwissel telt mee. Annuleer je een print, dan telt alleen wat er tot die
laag is verbruikt. Meldt de printer geen laag, dan schat FilMaNH het aan de hand van de printtijd.

**Stond de computer uit**, dan haalt FilMaNH de prints bij de volgende start in, ook na de slaapstand. Wat niet zeker
is, vraagt het je. Eén klik is dan genoeg.

**Niet afgeboekt?** Had een print geen spoel of is onduidelijk hoe hij afliep, dan staat boven elke pagina een rode
banner **Niet afgeboekt** tot je het hebt opgelost. Je krijgt ook een melding.

**Wegen maakt het precies.** Uit je wegingen leert FilMaNH hoeveel het echte verbruik afwijkt van de berekening. Vanaf
de tweede weging rekent het dat per filament mee. Staat er **ca.** voor een gewicht, dan is het geschat.

Twee bijzondere gevallen om na te lezen:

- **Printer niet bereikbaar als FilMaNH weer start:** dan rekent het met het begin en de geplande duur. Is het einde
  ruim voorbij, dan boekt het de print af. Meldt de printer later iets anders, dan corrigeert het de afboeking.
- **Twee filamenten van het bestand in dezelfde sleuf:** de printer slaat de wissel en het spoelen over, dus boekt
  FilMaNH ze ook niet af. Een spoeltoren wordt toch geprint en telt mee.

## 4. Overzicht

![Overzicht](images/01-uebersicht.png)

Hier zie je in één oogopslag wat er loopt en wat er op je wacht.

**Printers:** wat er print, staat groot bovenaan, met voortgang, resterende tijd, einde en geschatte kosten. Klopt er
iets niet, dan staat dat er direct onder: verkeerd materiaal, een andere kleur of een spoel die niet genoeg heeft. De
ringen zijn je spoelen in de AMS, elk in zijn eigen kleur. Een gestreepte ring betekent: er zit filament in, maar
FilMaNH weet niet welke spoel. Klik op de printer om hem te openen. Het lampje schakelt het licht, de camera toont het
[livebeeld](#livebeeld).

**Goed gelukt?** Dat vraagt FilMaNH na elke voltooide print. Meer daarover onder [Printdetails](#printdetails).

**Cijfers in één oogopslag** en **Laatst geprint** brengen je met één klik naar spoelen, statistieken en geschiedenis.

**Te doen** verzamelt alles waar jij voor nodig bent, het dringendste eerst. Elke regel heeft zijn eigen knop:

- prints die niet zijn afgeboekt of waarvan het [einde onbekend](#einde-onbekend) is
- sleuven waarin iets anders zit dan is ingevoerd ([Afstemming](#afstemming-met-de-printer))
- spoelen die gedroogd moeten worden, bijna leeg zijn of geen prijs hebben
- Bambu-spoelen waarvan de RFID-waarde 15 procentpunten of meer afwijkt van de berekende rest
- [onderhoud](#onderhoud) dat aan de beurt is
- in de verkoop: btw-aangiften, inkoopfacturen die je moet betalen, aanmaningen, leveringen van de komende 7 dagen,
  terugkerende facturen en opvolgingen

### Overzicht aanpassen

![Overzicht aanpassen](images/01b-anpassen.png)

Het overzicht is van jou. Klik met de rechtermuisknop op de pagina en kies **Overzicht aanpassen**, of gebruik de knop
helemaal onderaan.

- **Verplaatsen:** sleep een kaart naar zijn nieuwe plek, ook naar de andere kolom. Met het toetsenbord: selecteer de
  kaart en gebruik de pijltjestoetsen.
- **Verbergen:** klik op de min of sleep de kaart naar de balk onderaan.
- **Terughalen:** klik de kaart aan in de balk. Daar wachten ook **Printplan**, **Wil ik printen**, **Bijna leeg**,
  **Kosten per maand** en **Openstaande facturen**. Kaarten die nu niets te tonen hebben, verschijnen pas als er iets
  is.
- **Zijbalk opruimen:** de min naast een pagina verbergt die. De gegevens blijven. **Overzicht** en **Instellingen**
  staan er altijd.

**Gereed** sluit het aanpassen af, **Herstellen** zet de oorspronkelijke indeling terug. De indeling geldt alleen voor
deze computer.

### Spel

![Spel](images/90-spiel.png)

Duurt de print nog vier uur? In de zijbalk onder **Tijdverdrijf** wacht een spel: Lola, Mandy en Rico brengen filament
naar de printer en houden stofmuizen, motten en spaghetti bij de print weg. Het heeft 18 levels in drie werkplaatsen
en is nog een alfaversie.

| Toets | Wat er gebeurt |
|---|---|
| **Pijltjestoetsen** of **WASD** | lopen, spoelen duwen |
| **Spatie** | springen, in de lucht nog een keer voor een salto |
| **X** | pakken, bouwen, schieten |
| **1**, **2**, **3** | van figuur wisselen |
| **Esc**, **M** | pauze, geluid uit |

Een gamecontroller werkt ook. Per level zijn er drie sterren te halen: voor het doel, voor vier van de vijf
filamentresten en voor het cadeau. Aan de **Werkbank** in de levelkamer ruil je filamentresten in voor verbeteringen.

In de fotolijsten hangen je laatste prints. Aan spoelen, geschiedenis en printers verandert het spel niets. Heb je het
niet nodig, verberg het dan via [Overzicht aanpassen](#overzicht-aanpassen).

## 5. Spoelen

![Spoelen](images/05-spulen.png)

Je filamentrek op het scherm. De spoelen zien eruit zoals die van hun fabrikant, en aan de wikkeling zie je hoeveel er
nog op zit. Klik er een aan en rechts staat alles over die spoel.

Bovenaan zoek en filter je. **Vol** betekent daarbij: van de spoel is nog nooit geprint. Rechts ernaast wissel je
tussen **Raster** en **Lijst** en tussen twee soorten spoelen: **Origineel** toont ze zoals bij de fabrikant,
**Doorzichtig** maakt ze allemaal helder. Zo zie je ook bij kartonnen spoelen wat er nog op zit.

Het printerpictogram bovenaan drukt etiketten af voor alle spoelen die je op dat moment ziet. Hebben nieuwe spoelen er
nog geen, dan verschijnt **Ontbrekende etiketten**, dat precies die afdrukt.

**Meerdere tegelijk wijzigen:** Klik bovenaan op het vinkje en dan op de spoelen, met de Shift-toets ook hele rijen. In
de balk onderaan wijzig je de locatie, druk je labels af, markeer je ze als gedroogd of archiveer je ze. Winkel,
aankoopdatum en prijs staan onder **Meer …**.

**Uit een lijst:** **Importeren …** in het menu **…** bovenaan leest een CSV-bestand: je eigen lijst uit Excel of
Numbers (sla die daar op als CSV) of de export uit Spoolman of Bambuddy. FilMaNH herkent de kolommen aan hun kop, en
onder **Kolommen** wijs je ze zelf toe. Alleen het filament of het materiaal is nodig. Kent de catalogus het, dan vult
die kleurcode, dichtheid en leeggewicht aan. Het voorbeeld laat zien wat eruit komt. Wat je al hebt, wordt overgeslagen,
tenzij je het aanvinkt. Aan bestaande spoelen verandert niets. **Exporteren als CSV …** bewaart de spoelen die je op dat
moment ziet.

### Nieuwe spoel

![Nieuwe spoel](images/04-neue-spule.png)

Typ in het zoekveld wat er op de spoel staat, bijv. “sunlu petg wit”. Bovenaan verschijnen filamenten die je al eens
had, daaronder de **Catalogus** met meer dan 7.000 soorten. Met je keuze zijn kleur, nettogewicht en leeggewicht
ingevuld. Ook je eigen filamentprofielen uit Bambu Studio en OrcaSlicer staan erbij. Staat het jouwe er niet in, kies
dan **Zonder catalogus** en vul het zelf in.

Al het andere is niet verplicht:

- **Prijs:** hiermee kent FilMaNH de kosten van je prints.
- **Aantal:** bij 3 ontstaan drie spoelen, elk met een eigen nummer.
- **Rest nu:** voor aangebroken spoelen. Leeg gelaten betekent vol.
- **Lege spoel:** het leeggewicht uit de catalogus. Klopt het niet, vul dan het juiste in. FilMaNH onthoudt het voor
  elke nieuwe spoel van dit filament, ook in andere kleuren. Bestaande spoelen blijven zoals ze zijn.
- **Nummer:** vul je niets in, dan krijgt de spoel het volgende nummer dat nog nooit is gebruikt. Voor een eigen
  systeem vul je het zelf in. Nummers van lege, gearchiveerde spoelen mag je opnieuw gebruiken. Bij meerdere spoelen
  geldt je invoer voor de eerste, de andere krijgen de volgende vrije nummers.

Is er een weegschaal op de computer aangesloten, dan neemt de knop naast het veld het gewicht over. Bij **Rest nu**
trekt FilMaNH het leeggewicht er meteen af.

![Kleur kiezen](images/04c-farbe.png)

Zonder catalogus kies je de **Kleur** uit meer dan 80 filamentkleuren, van **Mat** via **Zijde** tot **Galaxy**, of je
mengt hem zelf. **+** voegt tot acht kleuren toe voor filament met kleurverloop.

**Nog sneller: streepjescode of webshoplink.** Beide gaan in het zoekveld.

- **EAN:** scan of typ de streepjescode op de spoel of de doos. De eerste keer kies je er het filament bij. Daarna
  kent FilMaNH het en vult het ook de prijs en de winkel van de vorige keer in.
- **Webshoplink:** FilMaNH leest naam, prijs en webshop van de productpagina en stelt passende filamenten voor. Dat
  werkt niet bij elke webshop, sommige geven deze gegevens niet vrij.

![Webshoplink](images/04b-shop-link.png)

Is de spoel aangemaakt, dan kun je meteen het etiket afdrukken. Bambu-spoelen met RFID hoef je helemaal niet aan te
maken, plaatsen is genoeg.

### Spoeldetails

![Spoel](images/06-spule.png)

Rechts staan rest, locatie, prijs en de geschiedenis met elke afboeking. Een klik op de locatie wijzigt die, **Meer**
toont de overige gegevens.

**Verkeerd afgeboekt?** Klik in de geschiedenis op de regel. Wegingen en correcties draai je daar terug met **Ongedaan
maken**, prints in de print zelf met **Afboeking terugdraaien**.

**Restjes opmaken** verschijnt als de spoel bijna leeg is of onder 30 % zakt. Het toont eenkleurige modellen in
hetzelfde materiaal die je al eens hebt geprint en waarvoor de rest nog genoeg is.

![Spoelmenu](images/07-spule-mehr.png)

In het menu **…** staan de overige acties. Een paar daarvan doen meer dan je denkt:

- **Bewerken:** merk, product, materiaal en kleur gelden voor alle spoelen van dit filament, net als de
  **Beoordeling** met sterren. Prijs, locatie en nummer gelden alleen voor deze ene. Wijzig je het nummer, dan heeft
  de spoel een nieuw etiket nodig en staat hij weer onder **Ontbrekende etiketten**.
- **Foto toevoegen:** toont de echte kleur, ook bij alle spoelen van dit filament.
- **Archiveren:** voor lege spoelen. Geschiedenis en kosten blijven bewaard. **Terughalen** brengt de spoel weer
  terug. Heeft een andere spoel intussen zijn nummer, dan krijgt hij een nieuw.
- **Verwijderen** wist een spoel definitief, bijvoorbeeld een die je per ongeluk hebt aangemaakt. Dat kan alleen
  zolang er in de geschiedenis geen print van is afgeboekt.

**Prijs pas later ingevuld?** Dan berekent FilMaNH de kosten van de al afgeboekte prints alsnog. Wijzig je een
bestaande prijs, dan blijven ze staan, tenzij je **Kosten van eerdere prints herberekenen met de nieuwe prijs**
aanvinkt.

### Wegen

![Wegen](images/08-wiegen.png)

Weeg de spoel met filament en al en vul het gewicht in. FilMaNH trekt het leeggewicht eraf en neemt de rest over.
Wijkt die duidelijk af van de berekening, dan laat het je dat weten. Misschien ontbreekt er dan een print, of het
leeggewicht klopt niet.

Is er geen leeggewicht bekend, vul het dan eerst in onder **Bewerken** bij **Lege spoel**. Corrigeer je het later, dan
rekent FilMaNH vanaf de laatste weging opnieuw.

**Met een USB-weegschaal** (bijv. Dymo M5) staat het gewicht vanzelf in het veld. **Toepassen** werkt zodra de
weegschaal tot rust is gekomen. Zelf typen kan ook gewoon. Je hoeft niets in te stellen, en of de weegschaal gram of
ounces toont, maakt niet uit. Dymo-weegschalen gaan na 3 minuten uit, dan helpt een druk op hun knop. Onder Windows is
dit nog niet met een echte weegschaal getest.

**Zonder weegschaal** zet **Rest corrigeren** in het menu **…** de rest rechtstreeks.

### Etiketten

![Etiketten](images/09-etiketten.png)

Op het etiket staan nummer, kleur, merk en product, met een QR-code erbij. Scan je die, dan gaat de spoel open.
**Geopend** blijft bij nieuwe spoelen leeg, zodat je het met de hand kunt invullen. Onder **Op het etiket** voeg je
meer toe, zoals printtemperatuur, locatie of de huidige **Rest**.

Onder **Afdrukken via** kies je de printer:

- **Brother QL via USB** (op de Mac, bijv. QL-570): FilMaNH drukt af zonder driver en herkent de geplaatste rol. Past
  het formaat daar niet bij, dan zegt het dat in plaats van verkeerd af te drukken.
- **Elke andere printer** die je computer kent: labelprinters van Brother, Dymo, Niimbot, Phomemo, Zebra of Rollo,
  maar ook de kantoorprinter met etikettenvellen.
- **Systeemafdrukdialoog …** heb je bijvoorbeeld nodig om een pdf te bewaren. Laat de schaal daar op 100 % staan.

![Etikettenvellen](images/09b-etiketten-bogen.png)

Onder **Sjabloon** vind je etikettenrollen en vellen van Avery Zweckform, Herma en Avery (US Letter) met hun
artikelnummers. Past er geen, dan maak je met **Aangepast formaat …** je eigen formaat. Is een vel al deels gebruikt,
dan gebruikt **Beginnen bij etiket** het verder. Maak vóór het eerste vel een proef op gewoon papier met **Kaders mee
afdrukken**. Het voorbeeld toont precies wat er uit de printer komt.

**NFC-stickers:** hiermee hoef je alleen je telefoon tegen de spoel te houden. Je beschrijft ze met de telefoon-apps
en met het station met NFC-lezer. Voor andere NFC-apps toont **NFC-sticker** in het menu **…** de inhoud als QR-code,
in het open formaat OpenSpool. **Direct na het toevoegen tonen** opent het venster na elke nieuwe spoel.

Spoelen met een chip van de fabriek in het open formaat OpenPrintTag, bijv. Prusament, voeg je toe met je telefoon:
houd hem tegen de chip en tik op **Nieuwe spoel aanmaken**.

### Vochtigheid

Open filament trekt vocht aan. FilMaNH herinnert je aan het drogen:

| Materiaal | Melding na |
|---|---|
| PETG, PCTG, PET | 30 dagen |
| TPU, TPE | 14 dagen |
| PA, PPA, PC, PVA, BVOH | 7 dagen |

De tijd telt vanaf het openen of de laatste droging. Zit de spoel in een AMS met minder dan 20 % vochtigheid, dan
blijft de melding weg. **Gedroogd** zet de tijd terug.

## 6. Printers

![Printer](images/10-drucker.png)

Elke printer heeft zijn eigen pagina, die je opent in de zijbalk. Is hij aan het printen, dan zie je het onderdeel in
3D groeien, in de kleuren van je spoelen. De laag die nu ontstaat, gloeit. De rest staat er als blauw hologram boven.
Is de print klaar terwijl je kijkt, dan bouwt hij zich nog een keer op als timelapse.

De camera draait vanzelf rond en vliegt af en toe naar de nozzle. Met slepen draai je het model, het muiswiel zoomt en
een dubbelklik zet de weergave terug. Is je computer hier te traag voor, dan toont FilMaNH een eenvoudigere weergave.

Daaronder staan de filamenten van de print met hun spoelen. Zit er een andere in, klik er dan op en kies de juiste.

![Temperatuur](images/10e-temperatur.png)

**Temperatuur** toont nozzle, bed en kamer sinds het begin van de print, bij de H2D en H2C beide nozzles. Ga met de muis
over een curve en je ziet waarde en tijd. Wat de printer niet meldt, ontbreekt. Na de print blijft het staan tot alles
is afgekoeld.

**De resterende tijd klopt meestal beter dan op de printer.** FilMaNH leert van je prints hoelang de voorbereiding
duurt en merkt vanaf 10 % of het sneller of langzamer gaat dan voorspeld. Dan staat er **aangepast** bij. Houd de muis
erop en je ziet de waarde van de printer. Dit begint per printer na drie prints, en alleen als het daar aantoonbaar
nauwkeuriger is.

**Bij de start controleert FilMaNH de print** en waarschuwt het je voor:

- **Verkeerd materiaal of een andere kleur** dan in het printbestand. **Spoel toewijzen** corrigeert de sleuf,
  **Negeren** verbergt de melding voor deze print.
- **Een spoel die niet genoeg heeft.** Je ziet hoe laat hij leeg is en of er een reservespoel in de AMS zit.
- **Abrasief filament op een zachte nozzle.** Koolstofvezel, glasvezel en glow slijten roestvrij staal en messing af,
  een geharde nozzle is beter.

![AMS](images/11-drucker-ams.png)

Verder naar beneden zie je de printer en de AMS met je spoelen erin, plus vochtigheid, temperatuur en een lopende
droging. Klik op een sleuf om een [spoel toe te wijzen](#spoel-toewijzen), of sleep hem erheen vanuit **Spoelen op de
plank**. Daarna volgen het verloop van de vochtigheid in de afgelopen 7 dagen, de externe spoel, het
[onderhoud](#onderhoud) en de laatste prints.

**Niet verbonden?** FilMaNH kijkt zelf waar het aan ligt en vertelt je bovenaan de pagina wat helpt: printer uit,
verkeerd netwerk, verkeerde toegangscode of geblokkeerde printbestanden. Een nieuwe code vul je daar meteen in.

Sommige printers hebben iets bijzonders:

- **H2D en H2C** hebben twee externe houders, links en rechts. Een lege houder wordt niet getoond.
- **H3C:** de AMS 3H toont negen sleuven, de externe ingangen heten **extern 1** tot en met **extern 9**.
- **P3C** met AMS 3P (zeven sleuven) is ingebouwd, maar nog niet op een echt apparaat gecontroleerd.
- **Nozzles van verschillende grootte:** de grootte staat bij de sleuf, bijv. “7 · ⌀ 0,6”. Op de H3C is dat nog niet
  met gemengde nozzles gecontroleerd.

### Livebeeld

![Live](images/10c-live.png)

**Live** rechtsboven toont wat de camera ziet. X1, H2D, H2S, H2C en P2S leveren video, A1, A1 mini, P1P en P1S losse
beelden. Voor video moet op de printer **LAN Mode Liveview** aanstaan. Af fabriek staat dat vaak uit, FilMaNH laat het
je dan weten.

Een klik op het beeld maakt het los: het loopt dan verder in een eigen klein venster terwijl jij iets anders doet.
Sleep het waarheen je wilt. Een klik erop opent het menu met **Altijd bovenop** en **Sluiten**. Onderaan in het
venster staan de resterende tijd, de laag en de tijd tot de volgende kleurwissel, elk apart uit te zetten. **Terug in
het programma** haalt het beeld weer terug.

### Camera’s

![Camera’s](images/10f-kameras.png)

**Camera’s** in de zijbalk toont alle printers tegelijk. Een klik op een beeld opent de printer, **Volledig scherm**
vult het hele scherm. Het onderdeel verschijnt vanaf twee camera’s; daarvoor open je de pagina onder Instellingen ›
**Printers**. De camera’s draaien alleen zolang je kijkt.

Met **+** voeg je een eigen netwerkcamera toe. Het adres staat in de handleiding of app van de camera: \`rtsp://\` voor
video (H.264), \`http://\` voor beelden (MJPEG of JPEG). Met een echte camera is dat nog niet getest.

### Licht en opslag

**Licht** schakelt de binnenverlichting, als de printer die heeft.

**Opslag** toont wat er op de SD-kaart of in de printer staat: camera-opnamen, timelapses en printbestanden. Met
**Verwijderen …** maak je ruimte, voor een hele categorie of voor losse bestanden. FilMaNH vraagt het eerst en
verwijdert alleen als de printer verbonden is en niet print. Van systeem- en logbestanden blijft het altijd af.
Timelapses van je prints bewaart het eerst op de computer, printbestanden ook als **Printbestanden bewaren** aanstaat.
Is de opslaglimiet bereikt, dan verwijdert het zonder te bewaren. **bewaard in FilMaNH** betekent: het bestand staat
al bij jou.

Verder bestuurt FilMaNH niets op de printer, alleen zet het bij sommige merken de camera aan voor het livebeeld. Het
start geen prints en verandert geen temperaturen.

### Snapmaker U1

![Snapmaker U1](images/10d-u1.png)

De U1 werkt met de originele firmware en met de Extended-firmware. FilMaNH vindt hem in het netwerk, anders helpt zijn
IP-adres. Een toegangscode heeft hij niet nodig. Alleen als in de Extended-firmware “Require Login” aanstaat, vraagt
FilMaNH om de **API-sleutel**. De verbinding loopt via poort 80 of 7125.

- **Koppen:** de vier koppen heten **T1** tot en met **T4**, elk met zijn eigen spoel. Snapmaker-spoelen met chip
  maakt FilMaNH bij het plaatsen zelf aan.
- **Afboeken:** elk filament gaat af van de spoel in de kop die het heeft geprint. Gaat de U1 verder met een andere
  kop omdat een spoel leeg is (Auto-Refill), dan verdeelt FilMaNH het verbruik over beide.
- **Prints terwijl FilMaNH uit stond** haalt het uit de printgeschiedenis van de U1. Voltooide worden afgeboekt,
  geannuleerde staan onder [Einde onbekend](#einde-onbekend).
- **Live:** met de Extended-firmware vloeiend met 25 beelden per seconde, met de originele firmware ongeveer één beeld
  per seconde.
- **Timelapses** haalt FilMaNH niet van de U1.

**Met Spoolman:** meldt je U1 zijn spoelen aan Spoolman (Extended-firmware), dan neemt FilMaNH ze per kop over.
Spoelen die het nog niet kent, maakt het aan. Is FilMaNH zelf met dezelfde Spoolman verbonden, dan telt het verbruik
toch maar één keer. NFC-stickers die je in FilMaNH toewijst, staan dan ook in Spoolman, waar de Extended-firmware ze
zoekt. Hoe je de verbinding instelt, staat onder [Spoolman](#spoolman).

### Andere printers (experimenteel)

FilMaNH leest ook Klipper-printers, Creality, Prusa, Anycubic, Elegoo en Flashforge. Deze koppelingen zijn gebouwd
naar de bronnen van open projecten en in de simulator getest, maar nog op geen enkel echt apparaat geprobeerd. Heb je
zo’n printer? Dan helpt een korte [terugmelding](https://github.com/NikolausH76/FilMaNH/issues) ons verder.

**Dit heb je nodig:**

| Merk | Modellen | Aanzetten op de printer | FilMaNH vraagt om |
|---|---|---|---|
| Klipper | alle met Moonraker, bijv. Qidi, Sovol, Voron, Elegoo Neptune 4 | niets | API-sleutel, als aanmelden nodig is |
| Creality | K1- en K2-familie, Hi, Ender-3 V3, K3 | niets | niets |
| Prusa | MK3.5, MK3.9, MK4/MK4S, MINI, XL, CORE One | niets | wachtwoord onder **Instellingen › Netwerk › PrusaLink** |
| Anycubic | Kobra 3, Kobra 4, Kobra S1, Kobra X | **LAN-modus** | niets |
| Elegoo | Centauri Carbon | niets | niets |
| Elegoo | Centauri Carbon 2 | **LAN-modus** | toegangscode, als die is ingesteld |
| Flashforge | Adventurer 5M en 5M Pro, AD5X, Creator 5 en 5 Pro, Guider 4 | meestal **LAN-modus** | toegangscode (“Check Code”, 8 tekens) |

**Let op bij de LAN-modus:** zolang die aanstaat, werken de app van de fabrikant en printen via zijn cloud niet. Met
nieuwere firmware haalt Anycubic de printer daarbij ook uit je account, en daar blijft hij uit als je de modus weer
uitzet. Je vindt de LAN-modus op de printer onder **Instellingen › Netwerk › LAN-modus**, bij Flashforge in de
netwerkinstellingen. Daar staat ook de Check Code.

**Dit krijg je** (zonder wisselsysteem heet de plaats **extern**):

| Merk | Plaatsen | Verbruik | Licht | Live |
|---|---|---|---|---|
| Klipper | **Koppen**, **MMU** (Happy Hare), **AFC**, **QIDI Box** | uit het printbestand | als een uitgang als licht benoemd is, bijv. \`caselight\` | eerste camera in Moonraker |
| Creality | CFS met **A** tot en met **D** | uit de bestandslijst van de printer | als de printer er een meldt | alleen oudere firmware, stilstaande beelden |
| Prusa | **MMU**, bij de XL **Koppen** | uit het printbestand | nee | nee |
| Anycubic | **ACE** met **Slot 1** tot en met **4** | van de printer, vaak pas na afloop | alleen Kobra S1 | ja, na enkele seconden |
| Elegoo | **Canvas** met **Slot 1** tot en met **4** | kort na afloop | ja | ja |
| Flashforge | AD5X: **IFS** met **Slot 1** tot en met **4**, Creator 5: **Koppen** | van de printer | 5M Pro en Creator 5 | als er een camera is |

Goed om te weten:

- **Geannuleerde prints** schat FilMaNH als de printer geen laag meldt: bij Creality en Flashforge naar de voortgang,
  bij Prusa naar de printtijd.
- **Met de hand invoeren** moet je het verbruik bij Elegoo voor bestanden van een USB-stick en op de Creator 5 als er
  meer dan één spoel in aanmerking komt. Die noemt alleen het totaal.
- **Stond FilMaNH uit,** dan haalt het prints bij Klipper, Creality en Elegoo alsnog uit de geschiedenis van de
  printer. Prusa, Anycubic en Flashforge houden er geen bij. Een geannuleerde print op de Centauri Carbon 2 staat
  daarna onder [Einde onbekend](#einde-onbekend).
- **Camera:** staat die bij Anycubic, Elegoo of Flashforge uit, dan zet FilMaNH hem voor het livebeeld aan en daarna
  weer uit. De Anycubic doet daarbij zijn licht aan. Blijft het beeld bij Elegoo weg, sluit dan andere programma’s die
  het tonen. De printer laat maar een paar kijkers toe.
- **Opslag** toont en verwijdert printbestanden bij alle merken behalve Flashforge, nooit tijdens een print.
- **Spoolman** op een Klipper-printer werkt zoals bij de [U1](#snapmaker-u1).
- Kobra 2 en oudere Anycubic-printers werken niet.

### Spoel toewijzen

![Spoel toewijzen](images/12-zuordnen.png)

Klik op een sleuf en FilMaNH vraagt: **Welke spoel zit in deze sleuf?** Passende spoelen staan bovenaan, dan de vrije,
ten slotte die uit andere sleuven. Kies je er een uit een andere sleuf, dan verhuist hij hierheen. **Sleuf is leeg**
heft de toewijzing op.

Kent FilMaNH de spoel nog niet, dan maakt **Nieuwe spoel …** hem aan en wijst hem meteen toe. Dat kan ook als de print
al loopt.

### Afstemming met de printer

![Afstemming](images/11b-abgleich.png)

Bambu-printers melden wat er in hun sleuven is ingesteld. Past dat niet bij je spoelen, dan vraagt FilMaNH het na. De
knoppen zijn meteen de antwoorden:

- **Welke spoel zit erin?** Materiaal, kleur of RFID-chip zijn anders dan bij de toegewezen spoel, of er is nog geen
  spoel toegewezen. Klik op **#… zit erin** of zoek met **Andere spoel …** de juiste.
- **… is leeg. … eruit gehaald?** De printer ziet geen filament meer. **Ja, eruit gehaald** heft de toewijzing op,
  **Zit er nog in** behoudt hem, bijv. als alleen het filament is teruggetrokken.

Bij spoelen zonder Bambu-chip kan de printer de kleur niet zien. Hij meldt dan alleen wat er op de printer of in de
slicer is ingesteld. Je antwoord geldt tot hij iets nieuws meldt.

### Onderhoud

![Onderhoud](images/10b-wartung.png)

Op de pagina van de printer staat zijn onderhoudsschema. FilMaNH telt de printuren mee en herinnert je eraan als er
iets aan de beurt is. Om te beginnen stelt het voor, passend bij het model:

| Taak | Interval |
|---|---|
| Nozzle controleren, hotend reinigen | elke 200 printuren |
| Geleiders reinigen en oliën, Z-spindels smeren | elke 3 maanden |
| Riemspanning controleren | elke 6 maanden |
| Koolstofstangen reinigen (X1 en P1) | elke 30 dagen |
| Luchtfilter controleren (gesloten printers) | elke 6 maanden |

**Gedaan** begint opnieuw te tellen. **Wijzigen** past een taak aan of verwijdert hem, **Taak toevoegen** maakt eigen
taken aan.

## 7. Printbestand controleren

![Printbestand controleren](images/13-druckdatei.png)

Is er genoeg filament? Dat zoek je uit vóór het printen: exporteer de geslicete plaat in Bambu Studio of OrcaSlicer
als \`.gcode.3mf\` en sleep het bestand naar het FilMaNH-venster. Of klik op **Printbestand controleren**.

FilMaNH laat zien welke spoelen genoeg hebben, wat de print ongeveer kost en hoelang hij duurt. Duren prints op deze
printer meestal langer of korter dan de slicer zegt, dan staat de verwachte duur vóór die van de slicer.

Staat er **samen genoeg**, dan heeft geen enkele spoel alleen genoeg, maar twee dezelfde na elkaar wel. Bevat het
bestand meerdere platen, dan kies je de plaat bovenaan. **Verkoopprijs** berekent wat je voor het onderdeel zou kunnen
vragen, zie [Projecten](#10-projecten). **Inplannen …** zet de print in het printplan.

## 8. Printplan

![Printplan](images/57-druckplan.png)

Het printplan verdeelt je prints over de printers en vertelt je wat er hierna komt. FilMaNH plant alleen. Starten doe
je zoals altijd in de slicer of op de printer.

**Een print inplannen:** sleep het geslicete bestand (\`.gcode.3mf\`) naar de pagina of klik op **Print inplannen …**.

![Print inplannen](images/58-einplanen.png)

Vertel FilMaNH hoe vaak, tot wanneer en voor welke opdracht, en of de print **’s nachts mag printen**. Je ziet meteen
op welke printer en wanneer hij aan de beurt zou zijn, of hij op tijd klaar is en of er genoeg filament is. Heb je nog
geen bestand, dan bewaart **Alleen noteren** de print met alleen een naam.

**Op de pagina** vind je:

- **Hierna:** per printer de volgende print en of het filament daarvoor al is geplaatst. **Openen** opent hem in de
  slicer.
- **Tijdlijn:** één rij per printer. Sleep een print naar een andere plek of naar een andere passende printer. Daar
  blijft hij tot je er met de rechtermuisknop op klikt en **Automatisch inplannen** kiest. **Lijst** toont hetzelfde
  per dag.
- **Filament voor het plan:** wat alle prints samen nodig hebben en of het genoeg is.
- **Nog niet ingepland:** alles wat je hebt genoteerd. **Bestand kiezen …** voegt het printbestand toe, **Inplannen**
  geeft de print een tijd.

Een rechtsklik op een print biedt al het andere, bijv. **Bewerken …**, **Afvinken als geprint** en **Uit het plan
verwijderen**.

**Zo wordt er verdeeld:** een bestand gaat alleen naar printers van het model waarvoor het is geslicet. Prints met een
datum gaan voor. In de rusttijd begint er geen print, maar een lange mag erin doorlopen. Daarna telt van welke print
het filament al is geplaatst en waar de printer het kortst stilstaat. Loopt er iets uit, dan rekent FilMaNH opnieuw.
Rusttijd en wisseltijd stel je in onder [Instellingen › Printers](#printers).

**Afvinken gaat vanzelf:** start je een geplande print, dan herkent FilMaNH hem en haalt het hem uit het plan zodra
hij klaar is. Wordt hij geannuleerd, dan plant het hem opnieuw in. De melding aan het einde van een print noemt meteen
de volgende.

## 9. Geschiedenis

![Geschiedenis](images/14-verlauf.png)

Alle prints, dag voor dag, met verbruik en kosten. Klik op de afbeelding om de print in 3D te zien, of op de regel
voor alle details. Bovenaan filter je op periode, resultaat, printer en materiaal. **CSV** exporteert de lijst voor
Excel en vergelijkbare programma’s.

**Verwijderen:** vink de prints aan, dan **Verwijderen** en **Echt verwijderen**. Printbestand, foto’s en timelapse
gaan mee weg. Het verbruik blijft van de spoelen afgeboekt.

### Printdetails

![Print](images/15-druck.png)

**Afbeeldingen.** De grote foto is het laatste beeld van de timelapse. Daarvoor moet **Timelapse** aan hebben gestaan
toen je de print verzond. Printers zoals de P2S nemen ook zonder timelapse op, dan gebruikt FilMaNH het laatste beeld
daarvan. Eigen foto’s sleep je naar het venster of voeg je toe met **+**. **3D** toont het model in de kleuren van je
spoelen.

**Timelapse.** Je kunt hem afspelen en met **Opslaan …** bewaren, op de Mac meteen in een formaat dat QuickTime
afspeelt. Ontbreekt hij nog, dan haalt **Timelapse zoeken** hem van de printer.

**Filament en kosten.** Je ziet per spoel de hoeveelheid, het spoelafval en de kosten, verdeeld in materiaal, stroom
en machine. Staat er **Prijs ontbreekt**, dan heeft een spoel geen prijs. De link ernaast brengt je erheen.

**Goed gelukt?** Dat vraagt FilMaNH na elke voltooide print: in het overzicht, bij de printer en op je telefoon.
**Afval** telt hem in de statistieken als mislukte print, zonder antwoord geldt hij als goed. De vraag verdwijnt met de
volgende print, uiterlijk na een dag. Uitzetten kan onder [Registratie](#registratie).

**Wat je verder kunt doen:**

- **Openen in slicer** opent het bewaarde printbestand. Komt het model van MakerWorld, dan brengt **MakerWorld** je
  daarheen.
- **Project** wijst de print toe aan een [project](#10-projecten), **Verkoopprijs** berekent er een prijs voor.
- **Als afval markeren** (menu **…**): het onderdeel is onbruikbaar en telt in de statistieken als mislukte print.
- **Afboeking terugdraaien** (menu **…**) geeft het verbruik terug aan de spoelen. Daarna boekt FilMaNH pas weer af
  als je op **Afboeken** klikt.

#### Als er iets niet klopt

**Niet afgeboekt – kies een spoel.** FilMaNH weet niet van welke spoel het moet afboeken. Er was in de sleuf geen
spoel ingevoerd, of hij kwam er pas na de print in. Kies de juiste en klik op **Afboeken**.

**Van de verkeerde spoel afgeboekt.** Kies in het menu **…** **Afboeking terugdraaien**, kies de juiste spoel en klik
op **Afboeken**. Dit kan gebeuren bij oudere printers zoals de P1S en de A1 mini. Die melden alleen bij de start uit
welke sleuf ze printen. Draaide FilMaNH toen nog niet, dan neemt het de ingevoerde spoel met hetzelfde materiaal en
dezelfde kleur.

**Printbestand niet beschikbaar.** Met **Verbruik invoeren …** vul je spoel en gram zelf in. Je hoeft niet te wachten:
de knop staat er al terwijl FilMaNH na de print nog tot 15 minuten zoekt. Bij Bambu-spoelen stelt FilMaNH een
hoeveelheid voor op basis van de RFID-waarde, maar die is grof. **Printbestand opnieuw zoeken** in het menu **…**
probeert het nog een keer. Heb je dezelfde print al eens gedaan, dan neemt FilMaNH de gegevens van toen en boekt het
vanzelf af. Naam, aantal lagen en duur moeten daarvoor overeenkomen.

**Het printbestand ontbreekt elke keer.** Misschien zet de printer verzonden bestanden niet op de stick of kaart. Bij
de X1, de P2S en de H2-serie is dat een schakelaar in Bambu Studio: **Apparaat › Print Opties › Verzonden bestanden
opslaan op externe opslag**. Staat hij uit, dan zie je dat op de pagina van de printer.

**De spoel raakte leeg.** Meldt de printer dat hij op is, dan zet FilMaNH hem op 0 g en haalt het hem uit de sleuf. De
rest van de print boekt het af van de volgende: de reservespoel in de AMS of de spoel die je plaatst en toewijst.
Toont de lege spoel nog een rest, dan helpt **Rest op 0 zetten**.

**Spoel tijdens de print gewisseld.** Dan staat het filament er in delen, per spoel met zijn lagen. Elk deel wordt
apart afgeboekt.

**Objecten overgeslagen.** Toch wordt de volledige hoeveelheid uit het printbestand afgeboekt. Eén keer wegen en de
voorraad klopt weer.

**De print werd afgebroken.** De reden staat bovenaan, alle fouten van de printer staan onder **Printermeldingen**.

### Einde onbekend

![Einde onbekend](images/16-druck-offen.png)

Soms weet FilMaNH niet hoe een print is afgelopen, bijvoorbeeld omdat de computer uit stond. Dan vraagt het je:
**Voltooid** of **Geannuleerd …** met de laag. Daarna wordt afgeboekt. Heeft het de print alleen als bestand op de
SD-kaart gevonden, dan is er ook **Niet geprint**.

Laat FilMaNH op de achtergrond draaien, dan gebeurt dit zelden. Prints die helemaal zonder FilMaNH liepen, vindt het
bij Bambu-printers alleen via de SD-kaart of de USB-stick in de printer. Zit geen van beide erin, dan staat dat op de
pagina van de printer.

## 10. Projecten

![Projecten](images/17a-projekte.png)

Een project bundelt prints die bij elkaar horen, bijvoorbeeld alle onderdelen van een lamp. Je ziet filament, tijd en
kosten in één oogopslag en krijgt er een verkoopprijs bij.

**Nieuw project** maakt er een aan. Prints voeg je toe met **Prints toevoegen**, of je kiest het project in de print
zelf.

![Project](images/17b-projekt.png)

**Ingekochte onderdelen** zijn alles wat niet uit de printer komt: ledstrip, schroeven, verzending. Met **Ingekocht
onderdeel toevoegen** vul je naam, aantal en stukprijs in. Foto’s van het onderdeel of de bon sleep je op de regel.
**Totale kosten** telt prints en ingekochte onderdelen bij elkaar op.

**De verkoopprijs** ontstaat zo:

1. printkosten uit materiaal, stroom en machine
2. plus je **Arbeidstijd** maal het uurtarief
3. plus **Toeslag voor mislukte prints**. Zitten er al mislukte prints in het project, dan tellen hun kosten al mee en
   wordt de toeslag daarmee kleiner.
4. plus **Opslag**, jouw winst

Ingekochte onderdelen komen erbij zonder toeslag voor mislukte prints. Opslag krijgen ze alleen met een vinkje, dat je
bij de verzending bijvoorbeeld weglaat. Uurtarief en standaardwaarden staan onder [Instellingen › Kosten](#kosten). De
opslag kun je per project wijzigen.

**En verder:** **Offerte** en **Factuur** maken een concept met deze prijs, **Opslaan als artikel …** maakt er een
[artikel](#artikelen) van. **Afdrukken …** drukt een overzicht op A4 af, **CSV** exporteert de prints.

**Klaar?** **Afsluiten** legt het project opzij, **Heropenen** haalt het terug. **Project verwijderen** verwijdert
alleen het project en zijn foto’s. De prints blijven.

## 11. Modellen

![Modellen](images/17-modelle.png)

Je catalogus: alle printmodellen van je harde schijf op één plek, met afbeelding. Bij geslicete bestanden zie je
meteen hoelang de print duurt en of er genoeg filament is. Wat je al hebt geprint, staat er ook bij.

**Modellen toevoegen:** sleep mappen of bestanden naar het venster of klik op **Toevoegen …**. FilMaNH leest 3MF, STL,
STEP en OBJ. **De bestanden blijven waar ze zijn.** FilMaNH verplaatst en verwijdert daar niets uit zichzelf.

- **Submappen als verzamelingen overnemen** maakt van elke submap een verzameling.
- **Nieuwe bestanden in de map automatisch opnemen** kijkt bij de start en elke tien minuten. Meteen kijken kan
  onderaan bij **Mappen** in het menu **…** met **Nu doorzoeken**. **Uit de catalogus halen** verwijdert daar alleen
  de vermelding, de map zelf blijft.
- Bestanden die alleen in iCloud of OneDrive staan, verschijnen wel in de catalogus, maar worden niet gedownload. Hun
  afbeelding komt zodra ze op de computer staan.

**Vinden:** filters zoals **Favorieten**, **Wil ik printen**, **Nooit geprint** en **Genoeg filament** staan bovenaan,
daarboven je **Verzamelingen**. Met een rechtsklik op een model markeer je het, leg je het in een verzameling, plan je
het in of verberg je het. **Meerdere selecteren** doet dat voor veel modellen tegelijk.

![Model](images/18-modell.png)

**Een model openen:** links vind je afbeelding, trefwoorden, notitie en herkomst, zoals de link naar de pagina waar
het vandaan komt. Rechts staan je prints ervan met kosten en duur.

- **Afdrukken** toont elk geslicet bestand. **Inplannen …** zet het in het [printplan](#8-printplan), **Openen in
  slicer** opent het. Bestanden die niet zijn geslicet, hebben nog geen printtijd en geen kosten.
- **Bestanden** neemt meer bestanden op, bijv. het project uit de slicer. Van wat je bijvoegt, bewaart FilMaNH een
  kopie. Wat je het laatst in de slicer open had, stelt het voor om te **Bijvoegen**.
- In het menu **…** brengt **Samenvoegen met ander model** twee versies bij elkaar. **Loskoppelen** haalt een print
  weg die er niet bij hoort.

Op het station en in de telefoon-apps bekijk je de catalogus, markeer je modellen en plan je ze in. Toevoegen en
ordenen doe je op de computer.

### Defecte modellen repareren

![Model repareren](images/18b-reparieren.png)

Sommige modellen van internet hebben gaten of andere fouten. FilMaNH controleert STL- en 3MF-bestanden en laat in de
catalogus zien wat bij het slicen zou storen, bijv. **3 gaten**. Het filter **Defect** toont ze allemaal. **kleine
fouten, printbaar** kun je negeren.

1. Open het model en klik bij het bestand op **Repareren …**.
2. Vergelijk voor en na. Slepen draait beide weergaven, het muiswiel zoomt.
3. **Opslaan** legt een nieuw bestand naast het origineel, bijv. “Rubber duck gerepareerd.stl”. Het origineel blijft
   zoals het is.

Ontbreekt er veel, bijv. de achterkant van een 3D-scan, dan schat FilMaNH het oppervlak en toont het dat in oranje.
Bekijk het resultaat dan goed.

In 3MF-projecten blijven platen, beschildering en instellingen behouden. Alleen projecten uit PrusaSlicer worden een
STL. De reparatie gebeurt op je computer, er wordt niets geüpload.

### Dubbele modellen

![Dubbele modellen](images/18c-doppelte.png)

Staat hetzelfde model meerdere keren op je schijf, dan verschijnt in de catalogus het filter **Dubbel**. Een klik
toont wat er meerdere keren is:

- **Zelfde bestand**: de inhoud is precies gelijk. **Naar prullenbak …** ruimt het overtollige bestand op nadat je dat
  hebt bevestigd. Vooraf vergelijkt FilMaNH beide nog een keer, en één bestand blijft altijd.
- **Zelfde vorm**: hetzelfde model staat twee keer in de catalogus, bijv. als STL en als 3MF. **Samenvoegen …** maakt
  er één item van, beide bestanden blijven. **Apart houden** verbergt de melding.

## 12. Statistieken

![Statistieken](images/19-auswertung.png)

Waar gaat het filament heen, en wat kost het? Bovenaan kies je printer en periode. Klik je bij **Kosten per maand** op
een maand, dan gaat de hele pagina alleen daarover. **Terug** brengt je er weer uit.

- **Kerncijfers** vergelijken met de periode ervoor. **Afval** zijn prints die na de eerste laag zijn geannuleerd of
  die je als afval hebt gemarkeerd. **Spoelafval** is het filament dat bij kleurwissels verloren gaat, inclusief
  spoeltoren.
- **Waar het geld naartoe gaat** verdeelt de kosten: materiaal, spoelafval, stroom en machine.
- **Per materiaal**, **Per printer**, de duurste **Modellen** en **Spoelafval per model** laten zien waar besparen
  loont.

![Kleuren en printtijden](images/19b-auswertung-zeiten.png)

- **Kleuren:** wat je het meest print. Hoe meer gram, hoe breder.
- **Wanneer er geprint wordt:** printuren per weekdag en tijdstip, plus de **Bezetting** van elke printer.
- **Redenen voor annulering:** de meest voorkomende meldingen van geannuleerde prints.

![Vochtigheid en schatting](images/19c-auswertung-feuchte.png)

- **Vochtigheid en mislukte prints:** mislukken er met vochtig filament meer prints? Het antwoord krijg je vanaf 20
  prints met een meetwaarde uit de AMS. Uitzetten kan onder Instellingen › Registratie.
- **Schatting en werkelijkheid:** hoe ver de slicer er bij tijd en gewicht naast zit.
- **Voorraad:** wat je voorraad waard is, welke spoelen al meer dan 6 maanden niet zijn aangeraakt en welke al meer
  dan 60 dagen open zijn en niet zijn gedroogd. Dit geldt altijd voor vandaag, welke periode je ook kiest.

Eerdere prints die je van de SD-kaart hebt overgenomen, tellen hier niet mee.

## 13. Inkoop

![Inkoop](images/20-einkauf.png)

Zo raakt je filament niet midden in een project op: stel voor een filament een **Minimumvoorraad** in spoelen in, hier
of onder Spoel › Bewerken.

- **Bijkopen:** filamenten onder hun minimumvoorraad, met winkel en laatste prijs. Bijna lege spoelen tellen niet als
  voorraad. **Gekocht** maakt meteen de nieuwe spoel aan, **Lijst kopiëren** kopieert de lijst om mee te nemen.
- **Raakt bijna op** toont filamenten die bij je verbruik van de laatste 90 dagen geen 4 weken meer meegaan, ook
  zonder minimumvoorraad.
- **Bijna leeg, zonder minimumvoorraad:** hier vul je die meteen in.

## 14. Verkoop

Verkoop je prints, dan schrijf je hier offertes en facturen, houd je betalingen in de gaten en bereid je de belasting
voor. Dit onderdeel is bedoeld voor bedrijven in Duitsland en Oostenrijk. Elke factuur is tegelijk een e-factuur
(ZUGFeRD, profiel EN 16931): een pdf om te lezen, met ingesloten gegevens voor boekhoudprogramma’s.

FilMaNH maakt de documenten en zet de cijfers klaar. Boekhouding en belastingaangifte blijven bij jou of je
boekhouder.

### De eerste factuur

1. **Bedrijf invullen:** Instellingen › **Bedrijf**. Zodra er een naam staat, verschijnt **Verkoop** in de zijbalk.
2. **Nummer controleren:** schreef je tot nu toe met een ander programma, vul dan onder **Nummers** het volgende vrije
   nummer in.
3. **Factuur aanmaken:** klik in **Facturen** op **+**. Typ de naam van de klant en dan wat je verkoopt, met aantal en
   prijs. Rechts zie je de kant-en-klare pdf.
4. **Definitief maken:** vanaf nu heeft de factuur haar nummer en kun je haar niet meer wijzigen.
5. **Versturen:** met **E-mail** of als **PDF**. Is het geld binnen, klik dan op **Betaald …**.

Bij grotere bestellingen loont een [opdracht](#opdrachten). Die houdt alles bij elkaar, van de offerte via prints en
pakbon tot de betaling. Verkoop je steeds hetzelfde, maak daar dan [artikelen](#artikelen) voor aan.

Facturen bekijken, betalingen registreren en opvolgingen afvinken kan ook op de [iPhone](iphone.md), op
[Android](android.md) en op het [station](station.md).

### Bedrijf

![Bedrijf](images/32-einst-firma.png)

Instellingen › **Bedrijf** bevat alles wat op je documenten staat. Rechts zie je een voorbeeldfactuur met die
gegevens.

- **Adres en contact:** naam, eigenaar of directie, adres, handelsregister.
- **Btw:** **Kleineondernemersregeling (KOR)** of **Met btw**, met belastingnummer en btw-id. Wat je met btw verder
  nog instelt, staat onder [Btw](#btw).
- **Bank en PayPal:** de IBAN staat op elke factuur, met ernaast een GiroCode die bank-apps scannen. Onder **Andere
  rekeningen** vul je bijvoorbeeld een spaarrekening in.
- **Briefhoofd:** logo (PNG, JPG of SVG) en kleur. Meer vormgeving biedt het [briefpapier](#briefpapier).
- **Nummers:** voor elk documenttype het volgende nummer. **Wijzigen …** legt de opbouw vast, bijv. RE-2026-0001, en
  of de telling elk jaar, elke maand of nooit opnieuw begint. FilMaNH noteert elke wijziging. Dat is je bewijs voor
  een sprong in de nummers.
- **Standaardwaarden:** taal, betalingstermijn, korting voor snelle betaling, geldigheid van offertes,
  aanmaningstermijn en aanmaningskosten voor nieuwe documenten.
- **Brutoprijzen voor particulieren:** nieuwe documenten voor particulieren beginnen met prijzen inclusief btw.
- **Verzuimmelding voor particulieren** (alleen Duitsland): met deze zin op de factuur zijn ook particulieren 30 dagen
  na de vervaldatum in verzuim, zonder aanmaning (§ 286 lid 3 BGB).

### E-mail

FilMaNH kan documenten en aanmaningen rechtstreeks versturen. Daarvoor vul je onder **Instellingen › E-mail** je
mailbox in. Zonder mailbox gaat je mailprogramma open.

E-mailadres en wachtwoord zijn meestal genoeg, de **Mailserver** vindt FilMaNH zelf. Stuur jezelf daarna met
**Testmail verzenden** een proefbericht.

- Sommige providers vereisen een apart wachtwoord voor mailprogramma’s (app-wachtwoord), zoals Gmail, iCloud en Yahoo.
- Adressen van Outlook.com en Hotmail werken niet. Microsoft accepteert daar geen wachtwoord meer.
- **Afzender per doel:** facturen, aanmaningen, offertes en contact kunnen een eigen afzender hebben. Leeg geldt de
  mailbox hierboven.
- **Kopie bewaren in ‘Verzonden’** zet elke mail ook in je mailbox. FilMaNH haalt nooit mails op.

Voor het verzenden zie je altijd de complete mail en kun je alles nog wijzigen. Pas **Verzenden** verstuurt hem. Het
wachtwoord staat in de sleutelhanger van de computer. Is een station het hoofdapparaat, dan verstuurt dat de mails en
staat het wachtwoord versleuteld op het station.

### Klanten

![Klanten](images/34-kunden.png)

**+** maakt een klant aan, dubbelklikken bewerkt hem. Op bedrijven, particulieren, archief en labels filter je
bovenaan. Het zoekveld vindt elk gegeven, ook contactpersonen en btw-id.

![Klant bewerken](images/41-kunde-bearbeiten.png)

- **Klant:** bedrijf of particulier, adres en contact. Overheidsinstanties in Duitsland hebben de **Leitweg-ID**
  nodig. Het klantnummer kent FilMaNH toe als je er geen invult.
- **Contactpersoon** (bij bedrijven): het **Hoofdcontact** staat in nieuwe documenten en in de aanhef.
- **Afleveradressen:** het adres met **Standaard voor nieuwe documenten** komt vanzelf op het document.
- **Voorwaarden:** wat je met deze klant hebt afgesproken, zoals betalingstermijn, korting voor snelle betaling,
  korting, netto of bruto. Nieuwe documenten nemen het over.
- **Notitie:** alleen voor jou.

Een paar voorwaarden doen meer dan je denkt:

- **Betaalwijze Incasso** zet de SEPA-machtiging van de klant in nieuwe facturen, zonder korting voor snelle betaling,
  zie [Incasso’s](#incassos).
- **Verzending** onthoudt of de klant post, e-mail of **E-mail met XRechnung** wil en markeert in het document de
  passende knop.
- **Factuur-e-mail** en **Kopie aan** gelden voor facturen, creditnota’s, aanmaningen en rekeningoverzichten. Al het
  andere gaat naar de contactpersoon.
- **Briefaanhef** stelt FilMaNH zelf samen, bijv. “Geachte mevrouw Dr. Muster,”. Alleen als hij anders moet luiden,
  vul je iets in.
- **Aanmaningsblokkade** sluit de klant uit van aanmaningen, desgewenst tot een bepaalde datum.

**Btw-id controleren:** **Controleren** vraagt bij de EU-dienst VIES na of het nummer geldig is. Dat gebeurt alleen
als je klikt; daarbij gaan dit nummer en je eigen nummer naar de EU. Met een eigen btw-id krijg je een
**Bevestigingsnummer** als bewijs.

**Klanten overnemen:** in het menu **…** bovenaan leest **Importeren …** een CSV-bestand (bijv. uit Lexware Office,
sevdesk of Excel) of een vCard. In het **Voorbeeld** zie je wat er binnenkomt. Klanten die er al zijn, blijven weg,
tenzij je ze aanvinkt. Exporteren doe je daar ook.

**Dubbel aangemaakt?** **Samenvoegen …** in het menu **…** van de klant verplaatst documenten, opdrachten en al het
andere naar de juiste klant en verwijdert de dubbele. Verder kun je klanten met documenten alleen archiveren.

### Klantdossier

![Klantdossier](images/39-kundenakte.png)

Klik een klant aan en rechts staat zijn geschiedenis: omzet, openstaande bedragen, hoe snel hij betaalt, plus
contactpersonen, opdrachten, documenten en betalingen. Een klik opent elke regel. Het **Wijzigingslog** legt vast
wanneer welk gegeven is gewijzigd.

**Activiteiten:** noteer telefoontjes, mails en afspraken met **+**. Een **Opvolging** herinnert je op een bepaalde
dag. Is ze aan de beurt, dan staat ze ook in het overzicht onder **Te doen**.

**Bekende rekeningen:** FilMaNH onthoudt van welke IBAN een klant betaalt en herkent hem daaraan in het volgende
bankafschrift. **Vergeten** verwijdert er een.

**Rekeningoverzicht …** (menu **…**) zet voor de klant zijn facturen bij elkaar op jouw briefpapier. **Openstaande
posten** toont wat er nog te betalen is, **Periode** alle bewegingen met saldo. Je bewaart het als pdf of verstuurt
het per e-mail. Documenten in een vreemde valuta zitten er niet bij.

**Privacy:** ook dit staat in het menu **…**.

- **Persoonsgegevens exporteren …** (art. 15 AVG/DSGVO): alle gegevens en documenten van de klant als ZIP, met een
  tekst met de verplichte informatie.
- **Blokkeren (privacy) …:** wil een klant verwijderd worden terwijl je zijn documenten nog moet bewaren, dan
  verwijdert dit meteen alles wat niet op de documenten staat. De rest blijft geblokkeerd in het archief tot de
  termijn verstrijkt. **Blokkade opheffen** geeft hem weer vrij, maar wat verwijderd is, komt niet terug.
- **Anonimiseren …:** pas als alle bewaartermijnen zijn verstreken. Dan verdwijnen documenten, betalingen en log
  definitief, alleen het klantnummer blijft. De termijnen staan onder [Archief](#archief).
- **Verwijderen …:** alleen voor klanten zonder definitieve documenten.

### Artikelen

![Artikelen](images/42-artikel.png)

Wat je vaker verkoopt, maak je met **+** aan als artikel: naam, prijs, eenheid, klaar. Typ je later in het document de
naam, het nummer of de EAN, dan neemt FilMaNH alles over.

- **Staffelprijzen:** vanaf een bepaald aantal geldt een andere prijs. In het document past die zich aan het aantal
  aan, zolang je hem niet zelf wijzigt.
- **Kosten per eenheid:** daaruit berekent FilMaNH de **Marge**. Ligt de prijs onder de kosten, dan staat er **onder
  kostprijs**. **Prijscontrole** betekent: de opslag uit Instellingen › Kosten wordt niet gehaald.
- **EAN, goederencode, land van oorsprong:** voor e-factuur en douane.

**Uit een project:** **Opslaan als artikel …** in het project neemt verkoopprijs en kostprijs per stuk over. De kosten
volgen daarna vanzelf het project, bijvoorbeeld als er prints bij komen. Wacht hiermee tot alle prints zijn afgeboekt
en alle spoelen een prijs hebben. Anders ontbreken de kosten en wordt de prijs te laag.

**Uit een lijst:** **Importeren …** in het menu **…** bovenaan leest een CSV-bestand. Alleen de kolom **Naam** is
verplicht. Staffelprijzen staan als “aantal: prijs”, meerdere gescheiden door “|”, bijv. “10: 11,50 | 50: 10”. Wat
niet te lezen is, toont het **Voorbeeld**. Artikelen die er al zijn, blijven weg, tenzij je ze aanvinkt.

Artikelen die in een document staan, kun je niet verwijderen, alleen archiveren. FilMaNH stelt ze dan niet meer voor.

#### Voorraad en opslagplaats

![Artikel met voorraad](images/63-artikel-bestand.png)

Print je op voorraad? Open het artikel en klik op **Voorraad bijhouden …**. FilMaNH weet dan hoeveel er klaar zijn en
waar ze liggen. Voor diensten laat je het gewoon uit.

- **Uitnemen …** en **Opslaan in voorraad …** wijzigen de voorraad, **Tellen …** zet hem op het getelde aantal.
  Vergist? In de **Geschiedenis** draait **Ongedaan maken** een boeking terug.
- **Opslagplaats** en **Minimumvoorraad** wijzig je door erop te klikken.

**Veel boekt FilMaNH zelf:**

- Een voltooide print komt in de voorraad als zijn printbestand aan het artikel is gekoppeld. Geannuleerde prints en
  uitval tellen niet. Uitzetten kan met **Voltooide prints vanzelf opslaan**.
- Een definitieve pakbon neemt de artikelen eruit, een factuur alleen wat nog op geen pakbon stond. Een annulering
  boekt terug.
- Is er te weinig voorraad, dan kun je het document toch definitief maken. De voorraad staat dan in de min.

**Bijprinten:** met **Printbestand koppelen …** vertel je FilMaNH welk bestand bij het artikel hoort en hoeveel stuks
één print oplevert. Zakt de voorraad onder het minimum, dan staat het artikel onder **Bijprinten**. **Inplannen …**
zet zoveel prints in het [printplan](#8-printplan) dat het weer genoeg is.

**Etiket …** drukt naam en nummer af, desgewenst met prijs, opslagplaats, QR-code en streepjescode. Wie de code op de
computer, op het station of met de telefoon scant, komt bij het artikel uit. Printers en sjablonen zijn dezelfde als
bij de [spoelen](#etiketten).

![Etiket voor een artikel](images/64-artikel-etikett.png)

### Opdrachten

![Opdrachten](images/43-auftraege.png)

Een opdracht houdt alles bij elkaar wat bij een bestelling hoort: offerte, prints, pakbon, factuur, arbeidstijd en
bestanden. Je ziet op elk moment wat klaar is, wat nog geleverd en wat nog gefactureerd moet worden.

**+** maakt een opdracht aan, titel, klant en leverdatum zijn genoeg. Een **Prioriteit** laat dringende opdrachten
opvallen. Heb je al een definitieve offerte, dan maakt **Opdracht aanmaken** in het menu **…** daarvan er een opdracht
van. Optionele en alternatieve posten gaan niet mee.

De lijst is op leverdatum gesorteerd, overschreden termijnen zijn rood. Bovenaan staan vier cijfers:

- **Orderportefeuille:** wat je voor bestelde opdrachten nog kunt factureren
- **In het vooruitzicht:** de waarde van je aanvragen en offertes
- **Openstaande vorderingen:** wat klanten je nog schuldig zijn
- **Termijn overschreden:** wat dringend is

Een opdracht kun je alleen verwijderen zolang er geen document definitief is. Anders markeer je hem met een rechtsklik
als geannuleerd of verloren.

#### In de opdracht

![Opdracht](images/44-auftrag.png)

Elke wijziging wordt meteen opgeslagen. Onder **Posities** staat wat de klant heeft besteld. Twee balken tonen per
positie hoeveel er geleverd en hoeveel er gefactureerd is. Houd je voor een artikel de
[voorraad](#voorraad-en-opslagplaats) bij, dan zie je ook hoeveel er op voorraad is en hoeveel er nog ontbreekt.
**Inplannen …** print de rest bij.

**De status loopt mee.** Je hoeft hem niet bij te houden, hij volgt documenten, prints en tijden:

| Status | Dit is er gebeurd |
|---|---|
| **Aanvraag** | nog geen document definitief gemaakt |
| **Offerte verstuurd** | een offerte is definitief gemaakt |
| **Besteld** | offerte geaccepteerd, orderbevestiging of eerste factuur definitief gemaakt |
| **In behandeling** | er is geprint, tijd geregistreerd of een deel geleverd of gefactureerd |
| **Voltooid** | alle projecten van de opdracht zijn afgesloten |
| **Geleverd** | alle posities zijn geleverd |
| **Gefactureerd** | alle posities zijn gefactureerd |
| **Betaald** | alles is gefactureerd en er staat geen factuur meer open |
| **Verloren** | alle offertes zijn afgewezen |

Een klik op de status stelt hem met de hand in, ook op **Geannuleerd**. Een punt erachter geeft dat aan. **Status uit
de documenten** laat hem weer meelopen.

Zonder posities komt de **Opdrachtwaarde** uit de orderbevestiging of de jongste offerte die niet is afgewezen.

#### Documenten uit de opdracht

**Document** maakt het volgende concept aan en vult het met wat nog openstaat:

- **Offerte** en **Orderbevestiging:** alle posities
- **Pakbon:** wat nog niet is geleverd
- **Factuur voor het openstaande** en **Proformafactuur:** wat nog niet is gefactureerd
- **Voorschotfactuur …:** een aandeel (voorgesteld 30 %) of een vast bedrag
- **Deelfactuur …:** de posities die je aanvinkt
- **Eindfactuur:** de rest, met de voorschotten er al afgetrokken. Na een voorschot maakt ook **Factuur voor het
  openstaande** er een.

Klant, bestelnummer, afleveradres en project gaan mee. Heb je al documenten zonder opdracht geschreven, dan haalt
**Documenten toewijzen …** in het menu **…** ze erbij. Ze tellen mee in de totalen, maar veranderen de stand van de
posities niet. **Inkoopfactuur boeken** wijst een uitgave toe aan de opdracht.

#### Productie en tijden

**Productie** toont de [projecten](#10-projecten) van de opdracht en hoe ver hun prints zijn. **Project aanmaken**
begint een nieuw project, **Project toewijzen …** neemt een bestaand. Zijn de eerste onderdelen klaar, dan staat er
**Deellevering mogelijk**.

**Tijden:** typ de activiteit in en klik op **Starten**. De stopwatch loopt door, ook als je FilMaNH afsluit.
**Stoppen** rondt naar boven af op hele minuten. Vergeten? **Tijd registreren** voert de tijd achteraf in.

**Factureren** maakt van alle openstaande factureerbare tijden een factuur in concept, met één positie per activiteit.
Verwijder je het concept, dan staan de tijden weer open.

#### Nabewerking

![Nabewerking](images/44b-nacharbeit.png)

Na het printen is er vaak nog werk: supports weghalen, schuren, controleren, inpakken. **Nabewerking …** onder de
posities legt per positie vast wat er moet gebeuren. **Bij het artikel onthouden voor volgende opdrachten** neemt de
stappen bij de volgende opdracht vanzelf over.

Een klik op een stap vinkt die voor alle stuks af, nog een klik maakt dat ongedaan. Met een rechtermuisklik vul je
maar een deel in, bijv. 12 van 25. De opdracht wordt pas **Voltooid** als alle stappen klaar zijn. Afvinken kan ook op
het Station en met je telefoon.

#### Datums in je agenda

**Aan agenda toevoegen** zet een datum in de agenda van je computer. Het agendapictogram staat naast de leverdatum van
een opdracht en bij elke open opvolging in het klantdossier. Bij open facturen staat **Aan agenda toevoegen** in het
menu **…** en wordt de vervaldag ingevuld.

Je agenda toont de afspraak en jij bevestigt die. Verandert de datum later, klik er dan nog een keer op en verwijder
de oude afspraak als die er nog staat. Is een datum voorbij, dan verdwijnt de knop. Met je telefoon werkt het net zo.

#### Nacalculatie

![Nacalculatie](images/45-nachkalkulation.png)

Was de opdracht de moeite waard? **Nacalculatie** zet **Plan** en **Werkelijk** naast elkaar:

- **Dekkingsbijdrage I:** opbrengst min materiaal, stroom, machine, ingekochte onderdelen en inkoopfacturen
- **Dekkingsbijdrage II:** daar ook je arbeid van afgetrokken, met het **Uurtarief voor je werk** uit de instellingen
- **Marge:** wat er van de opbrengst overblijft

**Kosten boven plan** verschijnt bij meer dan 10 % boven het plan. Staat er **Onvolledig**, dan zijn niet alle prints
afgeboekt of heeft een spoel geen prijs. Geplande kosten zijn er alleen als elke positie een artikel met kosten is.

#### Bestanden en geschiedenis

**Bestanden** neemt tekeningen, 3D-modellen, foto’s of de bestelling op, tot 25 MB per bestand. Ze zitten in elke
back-up. De **Geschiedenis** legt vast wat er wanneer is gebeurd en is niet te wijzigen.

#### Verzamelfactuur

Meerdere pakbonnen, één factuur: klik in **Offertes** met de rechtermuisknop op een definitieve pakbon en kies
**Verzamelfactuur …**. Vink de pakbonnen aan die mee moeten, ook uit andere opdrachten van dezelfde klant. **Factuur
aanmaken** maakt er een concept van, ingedeeld per pakbon. De pakbonnen krijgen daarna **gefactureerd**. Verwijder of
annuleer je de factuur, dan staan ze weer open.

#### Materiaaltraceerbaarheid

Wil je klant een bewijs waarmee er is geprint? Voor pakbonnen bij een opdracht of project zet FilMaNH per print op een
rij: onderdeel, datum, printer, materiaal, kleur, spoel en **Batch**. In het concept voegt **Bijvoegen** het overzicht
toe aan de pakbon, **Opslaan …** bewaart het als pdf. Bij een definitieve pakbon vind je het in het menu **…**. De
batch komt uit de gegevens van je spoel.

### Offertes en facturen

![Facturen](images/35-rechnungen.png)

**Offertes** bevat alles vóór de factuur: offertes, orderbevestigingen, pakbonnen en proformafacturen. **Facturen**
bevat facturen, creditnota’s en reeksen. **+** maakt iets nieuws aan, een rechtsklik laat zien wat er met een document
kan. **Aan te manen** toont achterstallige facturen waarvan ook de laatste aanmaningstermijn voorbij is.

#### Concept

![Nieuwe factuur](images/36-rechnung.png)

Een nieuw document is een **Concept**. Het wordt tijdens het typen opgeslagen, rechts zie je de pdf. Je kunt het op
elk moment wijzigen of verwijderen.

- **Klant:** typ naam, nummer of plaats. Een nieuwe klant maak je meteen mee aan. **Zonder klantgegevens** zet het
  adres alleen in dit document. Met de klant komen ook zijn voorwaarden mee.
- **Datum:** facturen dragen altijd de dag waarop je ze definitief maakt. **Leveringsdatum** is een dag of een
  periode.
- **Betaling:** **Nog open** met betalingstermijn en desgewenst korting voor snelle betaling. Heeft de klant al
  betaald, kies dan hoe. De factuur bevestigt dan de ontvangst.
- **Btw:** FilMaNH kiest de btw-situatie op basis van land en btw-id en zet de juiste vermelding op het document,
  bijv. bij leveringen binnen de EU, btw verlegd of export. Goederen naar landen buiten de EU, ook naar Zwitserland,
  zijn export. Voor pure diensten daarheen, bijv. een ontwerp, kies je **Dienst buiten de EU, niet belastbaar**.
- **Prijzen:** **Netto** of **Bruto**. Bij het omschakelen rekent FilMaNH ze om.

**Contant betaald?** FilMaNH is geen kassa en houdt geen kasboek bij. Contante ontvangsten boek je in je eigen kassa.
De factuur legt alleen vast dat het geld daar is binnengekomen.

#### Posities

![Offerte met kop en optionele post](images/46-angebot-positionen.png)

Tijdens het typen stelt FilMaNH artikelen en eerdere posities voor, ↓ en Enter nemen ze over. Enter in de prijs van de
laatste regel begint de volgende.

Het menu **…** naast elke positie biedt meer:

- **Korting, artikelnummer …:** korting alleen voor deze positie, plus gegevens voor e-factuur en douane. Een
  **Korting** onder de totalen geldt voor het hele document.
- **Kop, tekst, subtotaal, paginascheiding:** brengen structuur in langere documenten.
- **Optionele post** (desgewenst extra) en **Alternatieve post** (in plaats van een andere): alleen in de offerte. De
  klant ziet de prijs, in het totaal tellen ze niet mee. Maak je van de offerte een factuur, dan vraagt FilMaNH welke
  ervan erbij horen.
- **Opslaan als artikel …:** onthoudt de positie voor de volgende keer.

**Teksten:** inleiding en afsluiting komen uit de [tekstsjablonen](#tekstsjablonen) en kun je in het document
wijzigen.

#### Meer gegevens

**Gegevens toevoegen** onder de teksten haalt erbij wat niet elk document nodig heeft:

- **Afleveradres**, als dat afwijkt
- **Referenties:** ordernummer, project, contract of pakbon
- **Vreemde valuta:** valuta en koers met bron. De btw staat dan ook in euro op het document (§ 16 lid 6 UStG).
  GiroCode, incasso en factuur voor een klein bedrag bestaan alleen in euro.
- **SEPA-incasso**, zie [Incasso’s](#incassos)
- **Verzending en douane:** verzendwijze, trackingnummer, gewicht, incoterms, EORI-nummer
- **Bijlagen:** PDF, afbeeldingen, CSV, XLSX of ODS. Hoogstens 20 bestanden van elk 10 MB, samen 20 MB. Ze zitten
  daarna in de pdf en in de e-factuur.

#### Voorschot en eindfactuur

Bij grotere opdrachten factureer je in etappes. In het concept kies je de **Soort**, uit een
[opdracht](#documenten-uit-de-opdracht) ontstaan deze facturen rechtstreeks.

- **Voorschotfactuur:** geld vóór de levering.
- **Deelfactuur:** voor een deel dat al klaar is. In de eindfactuur wordt ze niet afgetrokken.
- **Eindfactuur:** **Voorschot aftrekken …** trekt de voorschotten af met nummer, datum en btw. **Nog te betalen**
  noemt de rest.

#### Proformafactuur en pakbon

**Proformafactuur:** voor de douane, niet om te betalen. Ze heeft een eigen nummer en geen e-factuur. Vul **Verzending
en douane** in en per positie goederencode en oorsprong.

**Pakbon:** posities en aantallen zonder prijzen. Heb je in het concept wel prijzen ingevuld, dan neemt de factuur ze
later over.

#### Definitief maken

**Voor het definitief maken** toont wat er nog ontbreekt, bijv. het btw-id bij een levering binnen de EU.

**Definitief maken** toont ter controle nummer, ontvanger, datum en bedrag. Daarna ligt het document vast: je kunt het
niet meer wijzigen of verwijderen, en de pdf blijft zoals hij is. Heb je je vergist, dan helpt
[Annuleren](#annuleren).

**Facturen voor een klein bedrag** tot € 250 bruto (Oostenrijk € 400) hebben geen ontvanger nodig. Zonder ontvanger
bevatten ze geen e-factuur. Dit geldt alleen in euro en alleen met btw of met de kleineondernemersregeling, niet voor
belastingvrije leveringen naar het buitenland, eindfacturen, incasso’s en afstandsverkopen.

#### Definitieve documenten

- **PDF** bewaart het document.
- **E-mail** opent de kant-en-klare mail met de pdf als bijlage. Overheidsinstanties en klanten met **E-mail met
  XRechnung** krijgen ook de XRechnung.
- **Betaald …** registreert de [betaling](#betalingen-bij-de-factuur), ook in delen.
- **Aanmanen …** verschijnt zodra een factuur achterstallig is, zie [Aanmaningen](#aanmaningen).

In het menu **…** maak je van een document het volgende: van de offerte een orderbevestiging of factuur, van de
factuur een pakbon. Daar vind je ook **Kopie als concept**, **XRechnung opslaan …** en bij offertes **Geaccepteerd**
en **Afgewezen**. Maak je op basis van een offerte een orderbevestiging of factuur definitief, dan geldt de offerte
vanzelf als geaccepteerd.

De **Geschiedenis** toont wanneer het document definitief is gemaakt, verzonden, betaald of aangemaand. **Bewaren
tot** noemt het einde van de wettelijke termijn, zie [Archief](#archief).

### Annuleren

Definitieve documenten worden nooit verwijderd, hun nummers blijven aaneengesloten. In plaats daarvan is er
**Annuleren** in het menu **…**.

- **Factuur:** FilMaNH maakt meteen een creditnota over het hele bedrag. Heeft de klant al betaald, dan staat dat er
  als terugbetaling op. **Terugbetaald …** registreert dat je het geld hebt teruggegeven.
- **Klopt maar een deel niet?** **Creditnota aanmaken** in het menu **…** corrigeert afzonderlijke posities.
- **Voorschotfactuur:** heeft een eindfactuur haar al afgetrokken, dan annuleer je eerst die eindfactuur.
- **Offerte, orderbevestiging, pakbon en proformafactuur** staan daarna op **Geannuleerd**. **Heropenen** draait dat
  terug.

### Terugkerende facturen

![Reeks](images/47-serien.png)

Voor alles wat regelmatig terugkomt, zoals een onderhoudscontract. Het snelst gaat het met een factuur die er al is:
kies in het menu **…** **Als terugkerend aanmaken …**. Leeg begin je in **Facturen** met **+** › **Nieuwe reeks …**.

Leg vast hoe vaak, vanaf wanneer en tot wanneer. Rechts zie je de volgende data. Belangrijk is deze keuze:

- **Als concept controleren:** je ziet elke factuur voordat ze de deur uit gaat.
- **Direct uitgeven:** FilMaNH maakt ze zelf definitief.

Schrijf \`{month}\`, \`{quarter}\`, \`{year}\` of \`{service_period}\` in onderwerp of posities en FilMaNH vult de periode in.
“Onderhoud {month}” wordt dan “Onderhoud december 2026”.

**Stond FilMaNH uit,** dan haalt het gemiste data in. Adres en incassomachtiging komen elke keer vers van de klant.
Lukt er iets niet, dan blijft de factuur een concept of stopt de reeks. Beide meldt het overzicht.

Op de pagina van de reeks wijzig je het sjabloon en de instellingen. **Nu aanmaken** haalt de volgende datum naar
voren, **Pauzeren** slaat data over tot **Hervatten**. Verwijder je de reeks, dan blijven haar facturen bewaard.

### Betalingen

![Betalingen](images/48-zahlungen.png)

Wie heeft er betaald? Je bankafschrift geeft het snelst antwoord. Het getal naast **Betalingen** in de zijbalk noemt
achterstallige facturen die je zou kunnen aanmanen.

#### Rekeningoverzicht

1. Download het afschrift uit internetbankieren of van PayPal. FilMaNH leest **camt.052, camt.053, camt.054** (XML of
   ZIP), **MT940** en **CSV** van elke bank.
2. Klik op **Bankafschrift inlezen …**. Bij CSV laat FilMaNH zien hoe het de kolommen begrijpt. Je kunt dat wijzigen.
3. Bij elke transactie stelt FilMaNH de passende factuur voor. **… zekere voorstellen overnemen** koppelt alle
   voorstellen met een groene punt in één keer.

Overlappen twee afschriften elkaar, dan komt er toch niets dubbel in. Voorgemerkte transacties laat FilMaNH weg.

Zo herkent FilMaNH een betaling: aan het factuurnummer, aan het bedrag (ook met korting voor snelle betaling) en aan
de rekening van de klant. Het herkent ook verzamelbetalingen, deelbetalingen, te hoge betalingen en gestorneerde
incasso’s.

**Geen passend voorstel?** **Andere …** of **Koppelen …** opent de transactie. Daar zoek je de factuur zelf en geef je
aan wat er met een verschil gebeurt: **Rest blijft open**, **Rest als korting** of **Rest als bankkosten**.
Privé-uitgaven en rekeningkosten verdwijnen met **Verbergen**. **Koppeling opheffen** via een rechtsklik maakt een
fout ongedaan.

Komt er een **Gestorneerde incasso** binnen, dan boekt FilMaNH de betaling terug en staat de factuur weer open.

#### Betalingen bij de factuur

**Betaald …** bij de factuur registreert een betaling met de hand. Betaalt de klant binnen de kortingstermijn het
bedrag met aftrek, dan geldt de factuur als betaald.

Niet alles is een betaling. **Afboeken zonder betaling …** in het menu **…** sluit een factuur af zonder dat er geld
binnenkomt:

- **Korting voor snelle betaling** en **Bankkosten** voor kleine verschillen
- **Korting** als je de klant tegemoetkomt
- **Oninbare vordering** als je het geld niet meer krijgt

Bij korting en oninbare vordering hoort een reden. Korting voor snelle betaling, korting en oninbare vordering
verlagen bij het factuurstelsel de btw in de maand waarin je ze invoert (§ 17 UStG).

**Te veel betaald?** Dat staat als **Tegoed van de klant** bij de factuur. In het menu **…** voer je in dat je het
hebt terugbetaald (**Tegoed terugbetalen …**), of je gebruikt het voor een andere factuur (**Verrekenen met andere
factuur …**).

**Vertypt?** **×** naast de betaling verwijdert haar weer.

#### Openstaande posten

![Openstaande posten](images/49-offene-posten.png)

Wie is je wat schuldig, en sinds wanneer? **Openstaande posten** toont het, gesorteerd op klant. Een klik op een
categorie bovenaan, bijv. **31–60 dagen**, filtert de lijst. Met **Peildatum** zie je de stand van een eerdere dag,
zoals voor de jaarafsluiting. **PDF** en **CSV** bewaren de lijst.

#### Incasso’s

Met SEPA-incasso int je facturen zelf. Eén keer instellen:

1. Vul onder Instellingen › **Bedrijf** je **Incassant-ID** in. Je krijgt het bij de Bundesbank, in Oostenrijk bij de
   Nationalbank. **Aankondigingstermijn incasso** bepaalt hoeveel dagen na de factuur er wordt geïnd, standaard 14.
2. Zet bij de klant onder **Voorwaarden** de betaalwijze op incasso en voer in zijn dossier onder
   **SEPA-machtigingen** met **+** de machtiging in die hij heeft ondertekend. Voor bedrijven is er de **Zakelijke
   incasso**. Na 36 maanden zonder incasso vervalt een machtiging.

Vanaf dan krijgen nieuwe facturen voor deze klant de incasso vanzelf, zonder korting voor snelle betaling. De factuur
kondigt de afschrijving ook meteen aan, een aparte vooraankondiging heb je niet nodig.

Om te innen ga je naar Betalingen › **Incasso’s**. **Incassobestand maken …** bewaart een bestand (pain.008) dat je
bij internetbankieren uploadt. Ontbreekt er iets bij een factuur, dan staat de reden ernaast. Ligt de dag te vroeg,
dan neemt FilMaNH de volgende bankwerkdag.

Met **Betalingen op incassodatum boeken** gelden de facturen op die dag als betaald. Zonder vinkje wacht FilMaNH op
het bankafschrift. Heeft de bank het bestand niet geaccepteerd, dan helpt **Verwerpen …**. Al geregistreerde
betalingen blijven daarbij staan: verwijder ze in de factuur met **×**, dan int je opnieuw.

### Aanmaningen

![Aanmanen](images/37-mahnen.png)

Is een factuur achterstallig, dan opent **Aanmanen …** een kant-en-klare brief. Niveau, nieuwe termijn en tekst stelt
FilMaNH voor, van de vriendelijke **Betalingsherinnering** tot de **Laatste aanmaning**. **Aanmaken** legt de
aanmaning vast, daarna klik je op **PDF** of **E-mail**.

Heeft de klant nog meer achterstallige facturen, dan vink je ze aan en komt alles in één brief.

**Wat je mag vragen,** berekent FilMaNH volgens de wet. Jij beslist of je het vraagt:

| | Duitsland | Oostenrijk |
|---|---|---|
| **Wettelijke rente** bij bedrijven | basisrente + 9 procentpunt (§ 288 BGB) | basisrente + 9,2 procentpunt (§ 456 UGB) |
| **Wettelijke rente** bij particulieren | basisrente + 5 procentpunt | 4 % |
| Verzuim begint | 30 dagen na de vervaldatum of na de eerste aanmaning | op de dag na de vervaldatum |
| **Forfaitaire vergoeding € 40,00** | alleen bij bedrijven (§ 288 lid 5 BGB) | alleen bij bedrijven (§ 458 UGB) |

- Particulieren in Duitsland zijn pas na een aanmaning in verzuim, tenzij de **Verzuimmelding voor particulieren** op
  de factuur staat (zie [Bedrijf](#bedrijf)).
- **Aanmaningskosten:** vanaf de 2e aanmaning stelt FilMaNH je standaardwaarde voor. De eerste aanmaning, die het
  verzuim pas veroorzaakt, mag niets kosten. Met de forfaitaire vergoeding worden de kosten verrekend.
- De basisrente brengt FilMaNH mee. Ontbreekt er een nieuwe, dan zegt het venster dat en levert de volgende update
  hem.

**Een klant niet aanmanen:** stel in zijn **Voorwaarden** een **Aanmaningsblokkade** in, desgewenst met einddatum.

#### Aanmaningsronde

![Aanmaningsronde](images/50-mahnlauf.png)

Allemaal in één keer aanmanen: Betalingen › **Aanmaningsronde** toont achterstallige facturen per klant. Aangevinkt
zijn de facturen waarvan de laatste termijn voorbij is.

1. Controleer de vinkjes. **Eén brief per klant** voegt meerdere facturen samen.
2. **… aanmaningen maken**.
3. **Alles als pdf bewaren …** om af te drukken of **E-mail** per brief.

Na een **Laatste aanmaning** is er niets meer aangevinkt. Dan helpt de volgende stap.

#### Vorderingsoverzicht

Betaalt iemand ondanks aanmaning niet, dan heeft een incassobureau, advocaat of rechtbank een overzicht nodig. Klik in
**Klanten** met de rechtermuisknop op de klant en kies **Vorderingsoverzicht …**. FilMaNH telt hoofdsom, rente,
aanmaningskosten en forfaitaire vergoeding bij elkaar op.

**Tekst voor de vordering kopiëren** zet de cijfers op het klembord, passend voor de Duitse online aanvraag
(Online-Mahnantrag).

### Uitgaven

![Uitgaven](images/51-ausgaben.png)

Hier komen de facturen terecht die je zelf krijgt: filament, onderdelen, stroom, software. FilMaNH herinnert je eraan
voordat er een vervalt of een korting voor snelle betaling afloopt.

#### Inkoopfactuur boeken

![Inkoopfactuur](images/52-ausgabe.png)

Sleep de factuur naar het venster, als pdf, e-factuur of foto.

- **E-facturen** (XRechnung, ZUGFeRD, Factur-X) vult FilMaNH volledig in. Het controleert daarbij verplichte gegevens,
  totalen en btw.
- **Bij andere pdf’s en foto’s** typ je de gegevens over. Het bestand is al bijgevoegd.

Kent FilMaNH de leverancier, dan vult het zijn standaardwaarden in. Nieuwe leveranciers maakt het aan bij het
**Boeken**. Klopt er iets niet, dan staat dat bovenaan, bijvoorbeeld als de btw niet bij het tarief past of je de
factuur al hebt.

- **Categorie:** hierop is het resultaatoverzicht ingedeeld, bijv. **Materialen en goederen** of **Software en
  abonnementen**. **Activa van geringe waarde** gaan tot € 800 netto (Oostenrijk € 1.000), daarboven zijn het **Vaste
  activa**.
- **Btw-situatie:** met **Volgens land: …** kiest FilMaNH zelf. Facturen uit de EU zijn een verwerving en hebben het
  btw-id van de leverancier nodig, bij alle andere landen gebruikt het § 13b. Komen er goederen van buiten de EU,
  bijv. filament uit China, kies dan zelf **Invoer (invoerbtw)**.
- **Bedragen:** één bedrag is genoeg, FilMaNH berekent de andere. **Ander tarief of categorie** splitst een factuur
  op.
- **Opdracht:** hiermee telt de factuur mee in de [nacalculatie](#nacalculatie) van die opdracht.

Het originele bestand blijft ongewijzigd bewaard. Een e-factuur toont FilMaNH rechts zo dat je haar kunt lezen. Heeft
de leverancier je iets teruggegeven, vink dan **Creditnota van leverancier** aan. Verkeerd geboekt? **Annuleren …**
via een rechtsklik, zolang er niets is betaald.

#### Leveranciers

**Leveranciers** toont bij wie je hoeveel koopt. Onder **Standaardwaarden** leg je vast wat bij elke factuur hetzelfde
is, bijv. categorie, betaalwijze of korting voor snelle betaling. Verwijderen kan alleen zonder facturen, anders
**Archiveren**.

#### Betalen

Alle openstaande facturen in één keer overmaken: **Betalen** vinkt aan wat binnen 7 dagen vervalt of waarvan de
korting voor snelle betaling dan afloopt. **Overschrijvingsbestand maken …** bewaart een verzameloverschrijving
(pain.001) voor internetbankieren. Vooraf heb je alleen je IBAN in de bedrijfsgegevens nodig.

Incasso, kaart en PayPal betalen vanzelf, die facturen staan apart. **Betalingen op de uitvoeringsdatum boeken** werkt
net als bij de [incasso’s](#incassos). **Verwerpen …** verwijdert hier ook de betalingen die met het bestand zijn
geboekt en nog niet op het bankafschrift staan.

#### Resultaat (kasstelsel)

**Resultaat (kasstelsel)** zet inkomsten en uitgaven per maand naast elkaar, op de dag van betaling. **PDF** bewaart
het overzicht als voorlopig: afschrijvingen, privéopnamen, betalingen aan het Finanzamt en uitgaven zonder factuur
ontbreken. Het vervangt geen belastingaangifte.

### Omzet

![Omzet](images/38-umsatz.png)

**Omzet** toont hoe je jaar loopt: netto-omzet, ontvangen geld, openstaande bedragen en de omzet per klant. Met de
kleineondernemersregeling zie je hoe dicht je bij de grens zit. Alleen je eigen valuta telt mee, op documenten in een
andere valuta wijst een melding bovenaan. **CSV** bewaart elke tabel.

#### Dekkingsbijdrage

![Dekkingsbijdrage](images/53-deckungsbeitrag.png)

Omzet is geen winst. **Dekkingsbijdrage** toont wat er na de kosten overblijft, per klant, artikel of opdracht. Bij
opdrachten tellen de werkelijke kosten uit de [nacalculatie](#nacalculatie), anders de kosten van het artikel.

Een **!** betekent: onvolledig. Dan ontbreekt er bijvoorbeeld een spoelprijs of is een print niet afgeboekt. Houd de
muis erop en je ziet wat er ontbreekt.

#### Kerncijfers

- **Stand vandaag:** wat openstaat, achterstallig is of binnenkort vervalt. Een klik brengt je erheen.
- **Offerteratio:** hoeveel van je offertes worden geaccepteerd, naar aantal en naar waarde.
- **Betaalduur:** hoelang je klanten erover doen en wie de meeste tijd neemt.
- **Topklanten en -artikelen:** de tien met de meeste omzet.

### Btw

![Btw](images/54-steuer.png)

FilMaNH berekent je aangiften voor het Finanzamt en herinnert je aan de termijnen. **Indienen moet je zelf doen:** je
neemt de waarden over in Mein ELSTER of FinanzOnline of uploadt daar het bestand.

Stel vooraf onder Instellingen › **Bedrijf** › **Btw** in wat voor jou geldt. Je belastingaanslag of je boekhouder
weet het:

- **Belastingstelsel:** bij **Factuurstelsel** telt een factuur met de levering, bij **Kasstelsel** pas met het geld.
  Voorschotten tellen altijd met de betaling.
- **Btw-aangifte:** maandelijks, per kwartaal of alleen jaarlijks.
- **Permanente termijnverlenging** (alleen Duitsland): elke btw-aangifte een maand later. Doe je maandelijks aangifte,
  vul dan ook de **Bijzondere vooruitbetaling** in. FilMaNH trekt die in december af.
- **Opgaaf ICP:** maandelijks of per kwartaal, zodra je een btw-id hebt. In Oostenrijk volgt ze de UVA.
- **Afstandsverkopen in de EU:** voor verkoop aan particulieren in andere EU-landen via de One-Stop-Shop (OSS).
  FilMaNH rekent dan met de btw van het land van bestemming.

#### Termijnen

**Termijnen** toont alle aangiften van het jaar met hun stand. Na het indienen klik je in de aangifte op **Als
ingediend markeren …**. Veranderen de cijfers daarna nog, dan meldt FilMaNH **gewijzigd sinds indiening**. Dan dien je
een gecorrigeerde aangifte in.

| Aangifte | Duitsland | Oostenrijk |
|---|---|---|
| Btw-aangifte (UVA) | 10e van de volgende maand, met permanente termijnverlenging een maand later | 15e van de tweede maand erna |
| alleen jaarlijks | 31 juli van het volgende jaar | |
| Opgaaf ICP | 25e van de volgende maand | einde van de volgende maand |
| OSS | einde van de maand na het kwartaal | idem |

Valt een termijn op een weekend of een landelijke feestdag (Oostenrijk: ook Goede Vrijdag en 24-12), dan geldt de
volgende werkdag, alleen bij OSS niet. Regionale feestdagen tellen niet.

**FilMaNH waarschuwt je voor grenzen:**

| Grens | Duitsland | Oostenrijk |
|---|---|---|
| Kleineondernemersregeling | € 25.000 in het vorige jaar, € 100.000 in het lopende jaar | € 55.000, in het lopende jaar € 60.500 |
| Kasstelsel | € 800.000 omzet in het vorige jaar | € 110.000 |
| Btw-aangifte maandelijks | meer dan € 9.000 btw in het vorige jaar | meer dan € 100.000 omzet |
| Btw-aangifte per kwartaal | meer dan € 2.000 btw in het vorige jaar | |
| Opgaaf ICP maandelijks | leveringen binnen de EU boven € 50.000 per kwartaal | volgt de UVA |
| Afstandsverkopen | € 10.000 | € 10.000 |

Met de kleineondernemersregeling zie je in plaats van de aangiften je omzet en de grens.

#### Btw-aangifte

![Btw-aangifte](images/55-voranmeldung.png)

De tabel volgt het formulier, met dezelfde vakken (Kennzahlen). Klik op een vak en je ziet elk document erachter. De
voorbelasting komt uit je [uitgaven](#uitgaven).

- **PDF** en **Documentenlijst** (CSV) zijn om over te nemen en te archiveren.
- **Bestand voor FinanzOnline** (Oostenrijk) bewaart de UVA (U30) als XML. Daarvoor is het belastingnummer van 9
  cijfers in de bedrijfsgegevens nodig.

#### Opgaaf ICP

**ICP** toont leveringen en diensten aan bedrijven in andere EU-landen, per btw-id in hele euro’s. Ontbreekt een
nummer of is het niet gecontroleerd, dan staat dat ernaast, zie [Klanten](#klanten). **Bestand voor ELSTER** (CSV) of
**Bestand voor FinanzOnline** (XML) upload je daar.

#### OSS

Hier zie je hoe dicht je bij de **Drempel** van € 10.000 zit, met daaronder de aangifte van het kwartaal per land.
**CSV** bewaart die om over te nemen in het portaal: in Duitsland bij het BZSt, in Oostenrijk in FinanzOnline.

### Archief

![Archief](images/56-archiv.png)

Btw › **Archief** is er voor de dag waarop iemand ernaar vraagt.

- **Export voor belastingcontrole:** bij een controle wil het Finanzamt je gegevens elektronisch ontvangen (§ 147 lid
  6 AO). **Exporteren …** zet ze in een ZIP die controleprogramma’s zoals IDEA lezen.
- **Procesdocumentatie:** FilMaNH schrijft een concept voor je over hoe facturen bij jou ontstaan en worden bewaard.
  De plaatsen tussen vierkante haken vul je zelf aan.
- **Alle verkoopgegevens:** een ZIP met alles, voor als je verhuist of een eigen kopie wilt.
- **Klanten met verlopen termijnen:** hun gegevens moeten worden verwijderd als niets dat verhindert (art. 17
  AVG/DSGVO). **Anonimiseren …** brengt je naar de klant.

**Zo lang moet je bewaren,** gerekend vanaf het einde van het jaar:

| Document | Duitsland | Oostenrijk |
|---|---|---|
| Facturen, creditnota’s, inkoopfacturen, bankafschriften | 8 jaar | 7 jaar |
| Offertes, orderbevestigingen, proformafacturen, aanmaningen | 6 jaar | 7 jaar |
| Procesdocumentatie | 10 jaar | 7 jaar |
| Pakbonnen | tot de factuur | 7 jaar |

De termijn begint met het einde van het kalenderjaar. Hij eindigt niet zolang het Finanzamt de belasting nog mag
wijzigen (Festsetzungsfrist). Vraag bij twijfel je boekhouder. FilMaNH verwijdert niets uit zichzelf.

### Voor de boekhouder

**Voor de boekhouder …** bovenaan in **Facturen** zet alles van een periode in één ZIP: je documenten en aanmaningen
als pdf, de inkoopfacturen in het origineel en lijsten als CSV. Kies de periode, **Opslaan …**, versturen, klaar.

**Werkt je boekhouder met DATEV?** Vink **DATEV-boekingsbatch** aan (alleen Duitsland). Je boekhouder vertelt je wat
je moet invullen, FilMaNH onthoudt het:

- **Adviseursnummer**, **Cliëntnummer** en **Rekeningschema** (SKR 03 of SKR 04)
- **Debiteuren** en crediteuren: allemaal op één verzamelrekening of elk met een eigen rekening, dan wordt van K-1001
  bijv. 11001
- afwijkende **Rekeningen**, indien gewenst. Leeg gelden die van het rekeningschema. Alleen voor omzet met 0 % btw
  moet je de rekening zelf invullen.

Betalingen, kortingen en bankkosten gaan alleen mee als je **Ook betalingen, kortingen en bankkosten boeken**
aanvinkt. Anders boekt de boekhouder ze uit de bankafschriften. De batch is niet definitief vastgelegd, dat doet het
kantoor na de controle. Ontbreekt bij een document in vreemde valuta de koers, dan breekt het opslaan af met een
melding.

### Briefpapier

![Briefpapier](images/33-briefbogen.png)

Zijn logo en kleur niet genoeg voor je? **Briefpapier ontwerpen …** onder Instellingen › **Bedrijf** toont de pagina
zoals die wordt afgedrukt. Elke wijziging geldt voor nieuwe documenten. Definitieve documenten houden hun uiterlijk.

- **Sjabloon:** **Klassiek**, **Modern**, **Compact** of **Leeg** als begin.
- **Invoegen:** tekst, afbeelding, lijn, vlak, voettekst of logo. Sleep ze naar hun plek, de grepen wijzigen de
  grootte, een dubbelklik bewerkt tekst.
- **Veld invoegen** zet een gegeven uit de bedrijfsgegevens in, bijv. de IBAN. Wijzig je het daar, dan verandert het
  hier mee.
- **Lagen** links: wat bovenaan staat, ligt vooraan. Het oog verbergt, het slot vergrendelt.
- **Lettertype:** er zitten er zes bij. **Op deze computer** gebruikt een geïnstalleerd lettertype, **Lettertype laden
  …** een TTF- of OTF-bestand.
- **Voorbedrukt papier:** kies de pdf van je drukker of een afbeelding in A4. Pagina 2 geldt voor de volgende
  pagina’s.

Adresveld, infoblok en posities staan vast volgens DIN 5008, zodat de vensterenvelop past. Ligt een element in het
adresveld of bedekt het infoblok of tekst, dan krijgt het een rode rand.

**Toetsen:** elementen klikken bij het slepen vast, met ⌘ ingedrukt (Windows: Ctrl) niet. Pijltjestoetsen verschuiven
0,5 mm, met ⇧ 5 mm. ⌘Z maakt ongedaan, ⌘D dupliceert, ⌘+ en ⌘− zoomen.

### Tekstsjablonen

![Tekstsjablonen](images/40-textvorlagen.png)

FilMaNH brengt teksten mee voor documenten, aanmaningen en e-mails. Wil je eigen teksten, open dan Instellingen ›
**Bedrijf** › **Tekstsjablonen** › **Bewerken …**.

1. Kies links het doel, bijv. **Factuur** of **Eerste aanmaning**, en bovenaan de taal.
2. **Eigen sjabloon maken** begint met de ingebouwde tekst.
3. Schrijf. Rechts zie je het voorbeeld met echte waarden.
4. Vink **Standaard voor nieuwe documenten** aan, dan geldt het sjabloon vanaf nu.

Heb je er meerdere, dan kies je in het document en bij het aanmanen naast **Teksten** welke je wilt.

**Plaatshouders** vervangt FilMaNH bij het definitief maken door de echte waarden. Je voegt ze in met **{ }**, het
menu toont alleen wat past. De belangrijkste:

| Onderdeel | Plaatshouders |
|---|---|
| Klant | \`{salutation}\`, \`{customer}\`, \`{customer_number}\`, \`{contact}\` |
| Document | \`{number}\`, \`{date}\`, \`{due}\`, \`{valid_until}\`, \`{subject}\`, \`{order_ref}\`, \`{order_no}\`, \`{project}\`, \`{delivery_date}\` |
| Periode | \`{service_period}\`, \`{month}\`, \`{quarter}\`, \`{year}\` |
| Bedragen | \`{amount}\`, \`{net}\`, \`{open}\`, \`{discount}\`, \`{discount_amount}\`, \`{discount_date}\` |
| Print | \`{material}\`, \`{weight}\`, \`{print_time}\` uit het project van het document |
| Aanmaning | \`{dunning_level}\`, \`{invoices}\`, \`{fee}\`, \`{interest}\`, \`{deadline}\`, \`{several}\` |
| Bedrijf | \`{company}\`, \`{sender}\` |

Op het document staat de aanhef al boven de tekst, \`{salutation}\` is bedoeld voor e-mails.

**Tekst alleen soms tonen:** \`{if discount}…{else}…{/if}\` toont het eerste deel als er een waarde is, anders het
tweede. Voorbeeld:
\`{if discount}Bij betaling vóór {discount_date} mag u {discount} aftrekken.{else}Te betalen vóór {due} zonder aftrek.{/if}\`.
\`{if not discount}\` keert het om. In aanmaningen geldt \`{if several}\` voor brieven over meerdere facturen.

## 15. Instellingen

**Instellingen** staat in de zijbalk, op de Mac ook in het menu FilMaNH (⌘,).

### Algemeen

- **Weergave:** licht, donker of zoals het systeem.
- **Kleuren:** **Kleurrijk** of **Neutraal**. Neutraal haalt bij symbolen en kaarten hun eigen kleur weg.
- **Taal:** je kunt uit zeven talen kiezen. Zonder keuze geldt de taal van het systeem.
- **Blijven draaien bij sluiten** en **Starten bij inloggen:** laat het liefst allebei aan, dan mist FilMaNH geen
  enkele print.

### Meldingen

![Meldingen](images/21b-einst-mitteilungen.png)

Per gebeurtenis kies je of **Computer** en **Telefoon** zich melden. Standaard aan:

- **Voltooid**, op beide
- **Storing**, op beide: de printer is gestopt, heeft geannuleerd of is midden in de print niet meer bereikbaar. Heb je
  zelf gepauzeerd of geannuleerd, dan komt er niets. Alleen printers die niet zeggen wie op pauze drukte (de meeste
  behalve Bambu Lab) melden zich na een minuut toch.
- **Zo meteen pauze**, op beide: 5 minuten voordat de print stopt om iets in te leggen of van kleur te wisselen.
- **Spoel raakt op** en **Nieuwe spoel herkend**, alleen op de computer

De rest zet je aan als je die nodig hebt: **Eerste laag klaar**, **Halverwege**, **Bed afgekoeld** (het onderdeel laat
los), **Spoel bijna leeg**, **AMS te vochtig** (vanaf 50%), **Drogen klaar** en **Onderhoud nodig**.

Daaronder:

- **Meldingen op deze computer:** staat dit uit, dan verschijnt er hier geen meer. De telefoon meldt gewoon door.
- **Ook als de telefoon-app dicht is:** Standaard uit. Zet je het aan, dan komen meldingen meteen op je telefoon, via
  de vrije app ntfy. Installeer die, tik daar op **+** en vul het onderwerp in dat FilMaNH toont. Alleen de naam van de
  printer en de gebeurtenis worden verstuurd, bij spoelen ook het nummer en het filament, nooit de naam van de print,
  via ntfy.sh. Wie het onderwerp kent, kan meelezen; **Nieuw onderwerp** sluit die buiten. Met **Eigen server** gebruik
  je je eigen server. Voor iPhones heeft die \`upstream-base-url: "https://ntfy.sh"\` nodig, anders komt het bericht te
  laat aan.
- **Geluiden:** voor **Voltooid** en **Fout**. Met **Bestand kiezen …** gebruik je een eigen geluid van maximaal 15
  seconden.

### Printers

![Printerinstellingen](images/22-einst-drucker.png)

**Toevoegen:** **Netwerk doorzoeken** vindt nieuwe printers. Zit er een in een ander netwerk, vul dat er dan naast in
of geef meteen het IP-adres op. Hetzelfde veld helpt bij een nieuw adres of een nieuwe toegangscode: dan heet de knop
**Bijwerken** en blijven toewijzingen en geschiedenis staan.

**Printuren tot nu toe:** vul in wat er op het display van de printer staat. FilMaNH telt vanaf daar verder.

**Binnenverlichting:** **Aan bij printstart** en **Uit na het printen**, meteen of na maximaal 30 minuten. Na een
geannuleerde print blijft het licht aan, zodat je ziet wat er aan de hand is. Beide werken alleen zolang FilMaNH
draait.

**Printplan:** in de **Rusttijd** begint er geen geplande print, standaard van 22 tot 7 uur. **Wisseltijd** is de
pauze tussen twee prints, standaard 15 minuten.

### Kosten

![Kosten](images/23-einst-kosten.png)

Met deze gegevens berekent FilMaNH wat een print kost:

- **Valuta en btw:** vooraf ingesteld op jouw land. **Bruto** of **Netto** bepaalt hoe prijzen worden getoond en
  ingevoerd.
- **Stroom:** **Stroomprijs** per kWh en het vermogen van de printer. Vul je er geen in, dan neemt FilMaNH het door
  Bambu gemeten gemiddelde, bijv. 80 W voor de A1 mini met PLA. Bij printers zonder meetwaarde, zoals de Snapmaker U1,
  staat er **Vermogen ontbreekt** tot je het invult.
- **Aanschaf van de printers:** aankoopprijs gedeeld door **Gebruiksduur**. € 799 over 5.000 printuren is € 0,16 per
  uur. Het bedrag telt altijd met de huidige aankoopprijs, ook bij oudere prints. Zonder **Meerekenen in de kosten**
  blijft het weg.
- **Verkoopprijs:** uurtarief, **Opslag** en **Toeslag voor mislukte prints** voor de prijscalculator. Het uurtarief
  geldt alleen voor je arbeidstijd, nooit voor de printtijd.

### Bedrijf en e-mail

Deze twee horen bij de verkoop en staan daar: [Bedrijf](#bedrijf) en [E-mail](#e-mail).

### Registratie

![Registratie](images/24-einst-erfassung.png)

- vanaf wanneer een spoel als **Bijna leeg** geldt
- of FilMaNH van wegingen leert en Bambu-spoelen met RFID zelf aanmaakt
- **Printbestanden bewaren:** bestand en afbeelding of alleen de afbeelding, en hoeveel ruimte ze hoogstens innemen
- **Timelapses downloaden:** één keer na de print. Daarna heb je de printer er niet meer voor nodig.
- **Printbestanden uit de slicer overnemen:** print je vanuit Bambu Studio of OrcaSlicer op deze computer, dan haalt
  FilMaNH het bestand meteen daar op. Zo wordt er ook afgeboekt als de printer het niet vrijgeeft.
- **Vochtigheid in statistieken:** toont daar **Vochtigheid en mislukte prints**. Er wordt ook gemeten als de
  schakelaar uit staat.
- **Na de print vragen: goed gelukt?** Standaard aan.

### Telefoon

![Telefoon](images/28-einst-iphone.png)

**QR-code tonen** koppelt een telefoon: tik in de app op **Koppelen met computer** en scan de code. Je kunt er zoveel
koppelen als je wilt. Onder **Gekoppelde apparaten** haal je er een weer weg.

![Telefoon koppelen](images/29-iphone-koppeln.png)

De eerste keer vraagt het systeem of FilMaNH verbindingen mag accepteren. Kies **Toestaan**, op Windows voor
privénetwerken. Lukt het op Windows toch niet, dan regelt **Toestaan** naast **Windows Firewall** het.

De verbinding blijft in je netwerk en is versleuteld. Wat de apps kunnen, staat in de handleidingen voor
[iPhone](iphone.md) en [Android](android.md).

### Station

![Station](images/30-einst-station.png)

Het [FilMaNH Station](https://github.com/NikolausH76/FilMaNH-Station) is een touchscherm naast
de printers, desgewenst met weegschaal en labelprinter. Zo koppel je het:

1. Zet **Station toestaan** aan.
2. Kies op het station deze computer.
3. Beide tonen dezelfde zescijferige code. Klopt die, klik dan op **Toestaan**.

![Station koppelen](images/31-station-koppeln.png)

Vindt het station de computer onder Windows niet, dan helpt ook hier **Toestaan** naast **Windows Firewall**. Wat het
station kan, staat in de [handleiding voor het station](station.md).

### Station als hoofdapparaat

Het station kan ook de leiding overnemen. Dan volgt het de prints dag en nacht en mag je computer uit staan. FilMaNH
op de computer bedien je zoals altijd, alles wat je wijzigt komt op het station terecht.

**Zo werkt het:**

1. Klik op **Station zoeken**, dan op **Koppelen** en sta de code op het station toe. Vindt FilMaNH het niet, vul dan
   het IP-adres in. Dat staat in de router.
2. **Overdragen …** stuurt alle gegevens naar het station, alleen de timelapsevideo’s blijven hier.
3. Heeft het station de overname bevestigd, dan start FilMaNH opnieuw. Klaar.

Een nieuw station zonder scherm heet in de lijst **nieuw, zonder scherm**. **Instellen** koppelt het zonder code, zie
[Station zonder scherm](station.md#zonder-scherm).

Daarna stel je hier ook wifi, taal en tijdzone van het station in, werk je het bij of start je het opnieuw.

**Goed om te weten:**

- **Koppel je telefoons één keer opnieuw,** want ze praten nu met het station. FilMaNH toont de QR-code net als voorheen
  onder Instellingen › **Telefoon**. Hetzelfde geldt na het terughalen.
- **Staat het station uit,** dan maakt deze computer na ongeveer 15 seconden zelf verbinding met de printers. Je ziet
  de lopende print en het livebeeld. Er wordt pas weer afgeboekt als het station terug is.
- **Verschillende versies** meldt FilMaNH bovenaan in het venster. Is het station nieuwer, dan brengt **Bijwerken** je
  naar de update van FilMaNH. Is het ouder, dan werk je het bij onder Instellingen › **Station**.
- **Terughalen …** maakt deze computer weer het hoofdapparaat, met alle gegevens van het station. Het station werkt
  dan met deze computer verder. **Terughalen en ontkoppelen …** maakt het helemaal los.
- **Station kapot?** **Verder zonder het station** neemt de laatste stand, die deze computer elke 30 seconden
  meeschrijft. Foto’s en timelapses van prints sinds de overdracht blijven op het station.

### Gegevens

![Gegevens](images/25-einst-daten.png)

**Back-up:** FilMaNH maakt elke dag een back-up en bewaart de laatste 14. **Nu back-up maken** maakt er meteen een,
**Herstellen …** zet er een terug.

De back-ups staan ook in de gegevensmap, dus op dezelfde schijf. Gaat die kapot, dan zijn ze ook weg. Kies daarom
onder **Tweede map** een andere schijf, een USB-stick of een cloudmap. Is die even niet bereikbaar, dan haalt FilMaNH
de kopieën later in.

**Wat erin zit:** spoelen, boekingen, prints en instellingen. Foto’s, printbestanden en timelapses zijn daar te groot
voor. Die staan in de **Gegevensmap**. Stap je over op een nieuwe computer, kopieer die dan mee.

**Als er iets stukgaat:** is de database beschadigd, dan repareert FilMaNH die bij het starten of neemt het de laatste
leesbare back-up. Wat er is gebeurd, laat het je weten. Raakt de schijf vol, dan waarschuwt het op tijd.

**Export** en **Import:** alle gegevens als JSON-bestand. Een import vervangt de huidige gegevens, die blijven als
back-up bewaard. **Printgeschiedenis** bewaart alle prints met kosten als CSV.

**Facturen in oude back-ups:** ontbreken in een oude back-up documenten die je sindsdien definitief hebt gemaakt, dan
waarschuwt FilMaNH je voor het terugzetten. Hun nummers geeft het daarna niet nog een keer uit.

**Met een station als hoofdapparaat** staan de back-ups op de SD-kaart daarvan en op een USB-stick, als er een in zit.
Deze computer bewaart daarnaast elke dag een kopie. **Herstellen …** en **Import** vervangen dan de gegevens op het
station.

### Spoolman

Gebruik je Spoolman? Dan houden beide elkaar bij. Onder Instellingen › **Gegevens** voer je het adres in,
**Controleren** toont wat er in welke richting gaat, **Verbinden** begint ermee. Er wordt elke minuut
gesynchroniseerd.

- **Nieuwe spoelen** verschijnen aan de andere kant, met filament en merk.
- **Verbruik** gaat in beide richtingen. Wat andere printers in Spoolman afboeken, staat in FilMaNH als **Uit
  Spoolman**.
- **Locatie, batch, notitie en NFC-stickers** lopen gelijk. Veranderen beide kanten tegelijk, dan geldt FilMaNH.
- **Verwijderen:** spoelen die je in FilMaNH verwijdert, verdwijnen alleen uit Spoolman als FilMaNH ze daar heeft
  aangemaakt en er daar niets van is verbruikt. Omgekeerd verwijdert Spoolman niets in FilMaNH.
- **Ontkoppelen** stopt het synchroniseren. Maak je opnieuw verbinding, dan wordt alles ingehaald.

**Maar één keer overstappen?** **Importeren uit Spoolman** leest de spoelen van de server of uit een exportbestand,
zonder blijvende verbinding.

Spoelen met een andere diameter dan 1,75 mm blijven altijd in Spoolman.

### Updates en Over FilMaNH

![Over FilMaNH](images/26-einst-ueber.png)

FilMaNH zoekt elk uur naar updates en downloadt ze op de achtergrond. Ze worden geïnstalleerd bij de volgende start of
meteen met **Versie … installeren**. Wat er nieuw is, staat onder **Nieuw in …**. Beide kun je uitzetten. Van elke
update wordt voor het installeren de echtheid gecontroleerd.

De **filamentcatalogus** houdt zichzelf actueel. **Bijwerken** haalt meteen de nieuwste op.

**Diagnose** › **Kopiëren** helpt ons als er iets niet lukt, zie [Veelgestelde vragen](#19-veelgestelde-vragen).

**Aanbevelen** kopieert de link naar FilMaNH. **FilMaNH steunen** brengt je naar Ko-fi. FilMaNH blijft gratis. Wie
wil, trakteert op koffie.

### Help

Deze handleiding, doorzoekbaar en in jouw taal. **F1** opent haar overal. Onder **Rondleiding** start je de
rondleiding nog een keer, helemaal of vanaf een bepaald hoofdstuk.

## 16. Op de achtergrond

Sluit je het venster, dan blijft FilMaNH draaien en volgt het je prints. Je ziet dat aan het symbool: op de Mac
rechtsboven in de menubalk, onder Windows rechtsonder naast de klok.

Tijdens een print verandert het symbool in een spoel in de kleur van het filament. Op de Mac staat de voortgang
ernaast, onder Windows zie je die als je de muis erop houdt. Printen er meerdere printers, dan zie je meerdere
spoelen.

**Symbool niet te zien?** Windows 11 verbergt nieuwe symbolen achter de pijl **^**. Sleep het van daar naar de
taakbalk.

**Helemaal afsluiten:** **Stoppen** in het menu van het symbool, op de Mac ook ⌘Q.

## 17. Toetsenbord en scanner

![Opdrachten](images/27-befehle.png)

De ene toets die het onthouden waard is: **⌘K** (Mac) of **Ctrl+K** (Windows). Typ wat je zoekt, een spoel, een klant,
een print, of wat je wilt doen, bijv. **Nieuwe opdracht**.

| Mac | Windows | Wat er gebeurt |
|---|---|---|
| ⌘K | Ctrl+K | zoeken en opdrachten |
| F1 | F1 | help |
| ⌘[ of ⌘← | Alt+← | terug, de terugknop van de muis werkt ook |
| ⌘] | Alt+→ | weer vooruit |
| ⌘F | Ctrl+F | zoeken, in de lijsten van de verkoop |
| ⌘N | Ctrl+N | nieuw aanmaken, in de lijsten van de verkoop |

**Slepen in plaats van klikken:** een printbestand op het venster wordt gecontroleerd. Afbeeldingen op een print of
project worden foto’s. Bestanden op een model worden bijgevoegd.

**Barcodescanner:** scan je het etiket van een spoel of van een [artikel](#voorraad-en-opslagplaats), dan gaat die
open. De EAN van een nieuwe spoel opent **Nieuwe spoel**.

## 18. Gegevens en privacy

Kort gezegd: alles blijft bij jou. Geen account, geen cloud.

- **Alle gegevens staan op je computer,** ook printbestanden, foto’s en timelapses. De map open je onder Instellingen
  › **Gegevens** › **Gegevensmap**.
- **Toegangscodes en wachtwoorden** voor mail en camera’s staan in de sleutelhanger van het systeem.
- **Het camerabeeld** komt rechtstreeks van de printer of van je eigen camera, alleen zolang je kijkt, en wordt niet
  opgeslagen.
- **Op de printer** leest FilMaNH alleen. Het schakelt de binnenverlichting, bij sommige printers voor **Live** de
  camera, en verwijdert alleen bestanden die je onder **Opslag** selecteert.
- **Uit de slicer** leest FilMaNH alleen de printbestanden die Bambu Studio en OrcaSlicer bij het printen opslaan.
  Uitzetten kan onder [Registratie](#registratie).

**In het netwerk** antwoordt FilMaNH alleen als je een telefoon hebt gekoppeld of **Station toestaan** hebt aangezet.
De verbinding is versleuteld, alleen gekoppelde apparaten krijgen gegevens (poort 47474 of een van de negen volgende).

**Is een station het hoofdapparaat,** dan staan de gegevens inclusief toegangscodes daarop. Deze computer haalt elke
30 seconden een kopie van de voorraad op.

**Met internet** maakt FilMaNH alleen hiervoor verbinding:

- naar updates zoeken en ze downloaden, de filamentcatalogus verversen
- e-mails versturen via je mailprovider, als je een mailbox instelt
- meldingen via ntfy sturen, als je dat aanzet: alleen de naam van de printer en de gebeurtenis, bij spoelen ook het
  nummer en het filament
- de pagina van een webshoplink lezen, als je er een plakt
- een btw-id controleren bij de EU-dienst VIES, als je op **Controleren** klikt
- het Spoolman-adres dat je zelf invoert

De volledige privacyverklaring: [DATENSCHUTZ.md](../DATENSCHUTZ.md).

## 19. Veelgestelde vragen

### Printers en verbinding

**De printer wordt niet gevonden.** Staat hij aan en zit hij in hetzelfde netwerk? Zit hij in een ander netwerk, voer
dan onder Instellingen › Printers dat netwerk of zijn IP-adres in.

**Bij de printer staat “verbinden …”, hoewel hij aanstaat.** Printers laten maar een paar verbindingen tegelijk toe.
Ook Bambu Studio, OrcaSlicer en Home Assistant bezetten er een, de telefoon-app van Bambu niet. Sluit er een van af.
FilMaNH blijft het zelf proberen en haalt de print in.

**“macOS weigert FilMaNH toegang tot het lokale netwerk”.** Zet FilMaNH aan in de Systeeminstellingen onder Privacy en
beveiliging › **Lokaal netwerk** en start het opnieuw. De knop **Systeeminstellingen openen** in het overzicht brengt
je erheen. Staat het al aan, zet het dan één keer uit en weer aan.

**De printer heeft een nieuw IP-adres.** FilMaNH vindt hem na een paar minuten zelf terug. Zo niet, klik dan onder
Instellingen › Printers op **Netwerk doorzoeken** en daarna op **Nieuw adres gebruiken**.

**“Toegangscode onjuist”.** De code op de printer is gewijzigd, bijvoorbeeld na een reset. Open de printer in de zijbalk
en vul daar de nieuwe in.

**Moet ik de LAN-modus of de ontwikkelaarsmodus aanzetten?** Bij Bambu Lab en Snapmaker niet. Anycubic, de Elegoo
Centauri Carbon 2 en meestal ook Flashforge hebben de LAN-modus nodig, zie [Andere
printers](#andere-printers-experimenteel).

**Live toont geen beeld.** Bij “Video via LAN staat uit op de printer” zet je op de printer **LAN Mode Liveview** aan.
Bij “Camera bezet” sluit je andere liveweergaven, bijvoorbeeld in Bambu Studio.

### Voorraad en kosten

**De voorraad klopt niet.** Eén keer [wegen](#wegen). FilMaNH leert van elke weging en rekent daarna nauwkeuriger.

**“Prijs ontbreekt” bij de kosten.** Een spoel van de print heeft geen prijs. Vul die in onder Spoel › **Bewerken**,
FilMaNH berekent de kosten dan alsnog.

**De computer stond uit tijdens een print.** Geeft niet. Bij de volgende start haalt FilMaNH de print in en boekt het
hem af, ook als de printer intussen uit is.

**Hoe krijg ik een foto van het afgewerkte onderdeel?** Zet bij het verzenden in Bambu Studio de timelapse aan, dat
geldt voor elke print apart. Of voeg in de print een eigen foto toe.

### Hulp krijgen

**Iets werkt niet.** Schrijf ons op GitHub, het liefst meteen nadat het is gebeurd:

1. Klik in FilMaNH op Instellingen › Over FilMaNH › **Diagnose** › **Kopiëren**.
2. Open op GitHub het formulier [Probleem melden](https://github.com/NikolausH76/FilMaNH/issues/new/choose) en plak de
   diagnose daar in.

De diagnose laat zien wat de printers het laatst hebben gemeld en wat FilMaNH daarvan heeft gemaakt. Serienummers,
adressen, toegangscodes en de namen van je prints staan er niet in.

---

© 2026 N. Hass. FilMaNH is een onafhankelijk project en aan geen enkele printerfabrikant verbonden.
`;export{e as default};