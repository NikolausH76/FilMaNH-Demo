var e=`# FilMaNH Station – Handleiding

Het FilMaNH Station staat naast je printers: een touchscherm, desgewenst met weegschaal, labelprinter en NFC-lezer.
Het werkt zelfstandig of samen met FilMaNH op de computer. Image, behuizing en onderdelenlijst vind je onder
[FilMaNH-Station](https://github.com/NikolausH76/FilMaNH-Station).

1. [Werkwijzen](#1-werkwijzen)
2. [Start](#2-start)
3. [Wegen en spoelen](#3-wegen-en-spoelen)
4. [Printers](#4-printers)
5. [Geschiedenis, modellen en statistieken](#5-geschiedenis-modellen-en-statistieken)
6. [Projecten en verkoop](#6-projecten-en-verkoop)
7. [Instellingen](#7-instellingen)
8. [USB-stick](#8-usb-stick)
9. [Alleen op de computer](#9-alleen-op-de-computer)

---

## 1. Werkwijzen

Bij het instellen bepaal je wie de voorraad bijhoudt:

- **Dit station:** het maakt zelf verbinding met de printers en boekt elke print af. Een computer heb je niet nodig,
  en die mag uit staan.
- **Computer:** FilMaNH op de computer houdt de voorraad bij, het station toont en bewerkt die. Zet daarvoor op de
  computer onder Instellingen › Station **Station toestaan** aan, kies op het station de computer en bevestig de code.

Omschakelen kan later in de **Instellingen** onder **Computers en telefoons** › **Hoofdapparaat**. Is het station het
hoofdapparaat, dan kun je FilMaNH op de computer toch gewoon blijven gebruiken, zie [Station als
hoofdapparaat](README.md#station-als-hoofdapparaat).

### Zonder scherm

Het station werkt ook zonder scherm. Het houdt dan de voorraad bij en je bedient het met FilMaNH op de computer (vanaf
versie 2.1.5).

1. Schrijf het image op de SD-kaart, sluit netwerkkabel en stroom aan en wacht een paar minuten.
2. Klik in FilMaNH onder Instellingen › Station op **Station zoeken**. Het heet daar **nieuw, zonder scherm**.
   Verschijnt het niet, vul dan het **IP-adres** uit de router in.
3. Klik op **Instellen** en daarna op **Overdragen**.
4. Wil je wifi, kies het daar dan met **Wifi kiezen …** en trek daarna de kabel los.

Een nieuw station accepteert alleen de eerste computer, stel het dus meteen na het aansluiten in.

**Computer kwijt?** Maak op de SD-kaart in het station \`bootfs\` een leeg bestand \`filmanh-neu-koppeln\` aan en start
het FilMaNH Station. Het accepteert dan één keer een nieuwe computer. De gegevens blijven.

Weegschaal, labelprinter en NFC-lezer op het station hebben een scherm nodig. Sluit je er later een aan, dan start de
bediening vanzelf.

## 2. Start

Vanaf hier kom je overal: **Printers**, **Printplan**, **Spoelen**, **Wegen**, **Nieuwe spoel**, **Etiket**,
**Geschiedenis**, **Modellen**, **Projecten**, **Statistieken**, **Verkoop** en **Help**. **Verkoop** verschijnt zodra
die op de computer is ingesteld.

**… te doen** verzamelt wat op je wacht: prints zonder spoel, afwijkingen in de AMS, onderhoud dat aan de beurt is of
filament dat gedroogd moet worden.

Bovenaan zie je weegschaal en labelprinter, als ze zijn aangesloten. De punt toont de gekoppelde computer: groen is
verbonden, rood niet. Helemaal rechts zit de uitknop. **Schakel het station altijd eerst daar uit** voordat je de
stekker eruit trekt.

**Startscherm aanpassen:** houd een tegel ingedrukt. Dan kun je tegels verplaatsen, met de min verbergen en onderaan
weer terughalen. In plaats van de naam kan bovenaan je eigen logo staan, zie [Instellingen](#7-instellingen).

**Rustscherm:** na drie minuten zonder aanraking toont het station de klok, het weer en lopende prints. Het model
groeit mee met de print. Het landschap daarachter volgt het echte weer, het moment van de dag en de seizoenen. ’s
Avonds gaat in het huis het licht aan, om 23.30 uur gaat het uit. Op feestdagen gebeurt er buiten iets, passend bij je
land: vuurwerk met oud en nieuw, de haas met Pasen, pompoenen met Halloween en nog heel wat meer. Onder de datum zie
je hoeveel meter filament je nog te gaan hebt tot het hoofdkwartier 49504. Alles wat je ooit hebt geprint, telt mee.
Op veel dagen staat daar afwisselend wat er ergens in de wereld wordt gevierd. Rechtsonder zie je de belasting en
temperatuur van de Raspberry Pi en de vrije ruimte op de kaart en de USB-opslag.

Print er niets, dan gaat het scherm na een uur uit. Een tik wekt het. Er wordt al die tijd gewoon geregistreerd.

## 3. Wegen en spoelen

- **Wegen:** leg de spoel erop, scan hem of zoek hem op met **Spoel kiezen**, dan **Toepassen**. Het leeggewicht trekt
  het station er zelf af. Zonder weegschaal tik je op het gewicht en voer je het in.
- **Nieuwe spoel:** uit de catalogus, via streepjescode of webshoplink. Bij **Aangebroken** komt het gewicht van de
  weegschaal of vul je het zelf in. Ontbreekt de kleur in de catalogus, tik dan op **Andere kleur**.
- **Etiket:** drukt het etiket van een spoel af, met **Rest** ook hoeveel er op dat moment nog op zit.
- **Spoelen:** je hele voorraad met zoekfunctie en filters. Een geopende spoel kun je bewerken, als gedroogd markeren,
  archiveren of verwijderen. Met **Selecteren** wijzig je er meerdere tegelijk: locatie, labels, gedroogd, archief,
  winkel en prijs.

### NFC-lezer

Met een NFC-lezer herkent het station een spoel zodra je hem ervoor houdt. Je hebt de module PN532 (V3) en vier kabels
nodig:

1. Zet op de module schakelaar 1 op ON en schakelaar 2 op OFF (I²C).
2. Schakel het station uit en haal de stekker eruit.
3. Steek de kabels op de pinnen van de Raspberry Pi:

   | PN532 | Raspberry Pi |
   |---|---|
   | VCC | Pin 1 (3,3 V, niet 5 V) |
   | SDA | Pin 3 |
   | SCL | Pin 5 |
   | GND | Pin 9 |

4. Schakel het station in en zet in de **Instellingen** onder **Systeem** de **NFC-lezer** op **Aan**. Daaronder staat
   dan **verbonden**.

Het Raspberry Pi Touch Display 2 past ernaast: de stroomkabel daarvan komt op de buitenste rij, rood op pin 2, zwart
op pin 6. Staat er op een gegeven moment **NFC-lezer hangt**, schakel het station dan uit en haal het even van de
stroom. Helpt dat niet, controleer dan de kabels.

**Zo gebruik je hem:**

- **Lezen:** houd de sticker ervoor en de spoel gaat open. Bij het wegen en bij het etiket wordt hij meteen gekozen.
- **Beschrijven:** tik in de spoel op **NFC** en houd de sticker ervoor tot **Sticker beschreven** verschijnt. Het
  moet een NTAG215 of groter zijn. Daarna kun je een tweede sticker voor de andere kant beschrijven. **Aanmaken en NFC
  schrijven** doet beide in één keer.
- **Onbekende sticker:** tik onder **Welke spoel is dit?** op de juiste spoel.
- **Originele spoelen van Bambu Lab en Snapmaker** hebben al een chip. Tik op **Nieuwe spoel** en **NFC** en houd de
  spoel ervoor, eerst de ene, dan de andere kant. Merk, materiaal, kleur en nettogewicht komen van de chip.
- **Sticker losmaken:** tik in de spoel op het potlood en dan twee keer op de code van de sticker.

Bambu-spoelen herkent ook een Snapmaker U1 met Extended-firmware: kent het station beide kanten, dan komen ze vanzelf
in de juiste kop terecht. De AMS van Bambu Lab herkent daarentegen alleen eigen chips, geen stickers.

Prusament en andere spoelen met OpenPrintTag hebben een ander type chip, dat deze module niet kan lezen. Gebruik
daarvoor je telefoon.

Houdt de computer de voorraad bij, dan is daar voor NFC FilMaNH vanaf 2.1.1 nodig.

## 4. Printers

De gekozen printer staat groot links, met lopende print, resterende tijd en de spoelen in de AMS. Rechts wissel je naar
de andere. **Alle printers tonen** toont alle livebeelden naast elkaar. Ook die van je eigen camera’s.

- **Livebeeld:** wat de camera ziet. Bij sommige merken zet het station de camera daarvoor aan en daarna weer uit.
- **Temperatuur:** tijdens de print zie je nozzle, bed en kamer. Tik erop om de curves te zien.
- **Goed gelukt?** Dat vraagt het station na een voltooide print. **Afval** telt hem als mislukt, zonder antwoord geldt
  hij als goed.
- **Details:** sleuven, binnenverlichting, opslag, onderhoud en de instellingen van de printer.
- **Niet verbonden?** Onder **Details** staat waar het aan ligt en wat helpt. Een nieuwe toegangscode vul je daar meteen
  in.
- **Printbestand controleren:** is er genoeg filament, en wat kost de print? Het bestand komt van de computer of van
  de USB-stick.

**Met je vingers:** twee vingers vergroten elke pagina, ook het livebeeld, met één vinger verschuif je die dan. Twee
keer tikken haalt dichterbij en weer terug. In de 3D-weergave draait één vinger het model, twee vingers zoomen en
verschuiven.

Het verbruik wordt na elke print vanzelf afgeboekt. Vindt het station geen passende spoel, dan wacht de print in de
geschiedenis onder **Open** op je.

Welke printers werken en wat je erop instelt, staat in de handleiding voor de computer onder [Snapmaker
U1](README.md#snapmaker-u1) en [Andere printers](README.md#andere-printers-experimenteel).

### Printplan

**Printplan** toont per printer wat er hierna komt en of het filament al is geplaatst. **Alle** toont het hele plan.

**Print inplannen** begint met het printbestand, daarna kies je **Aantal**, **Klaar voor** en **Opdracht**.
**Noteren** bewaart een print eerst alleen met een naam. Tik op een print om hem op een andere printer te zetten, af
te vinken of te wijzigen. Hoe FilMaNH verdeelt, staat onder [Printplan](README.md#8-printplan).

## 5. Geschiedenis, modellen en statistieken

- **Geschiedenis:** **Open** toont wat nog niet is afgeboekt, **Alle** de rest met zoekfunctie en filters. **CSV**
  komt op de USB-stick.
- **Modellen:** je [modelcatalogus](README.md#11-modellen) met printtijd, gewicht en kosten. Je kunt modellen markeren
  en met **Inplannen** in het printplan zetten. Heeft een model fouten, dan staat dat erbij, bijv. **3 gaten**.
  Toevoegen, ordenen en repareren doe je op de computer.
- **Statistieken:** kosten per maand, waar het geld naartoe gaat, kleuren, mislukte prints en meer. Tik op een maand
  om die dag voor dag te zien.

## 6. Projecten en verkoop

**Projecten** kun je hier aanmaken, van arbeidstijd, aantal en opslag voorzien en afsluiten.

**Verkoop** toont wat er nu loopt:

- **Opdrachten** op leverdatum, met productie, leverstand en wat er op voorraad is
- **Facturen** met openstaande en achterstallige bedragen. **Betaling registreren** kan hier, de pdf komt op de
  USB-stick.
- **Offertes**, **Klanten** met hun **Opvolgingen** en **Omzet**
- **Artikelen** met voorraad en opslagplaats

Heeft de opdracht **Nabewerking**, dan opent **Afvinken** de stappen in het groot: **Alle** vinkt alles af, **+** en
**−** tellen stuk voor stuk. Welke stappen er zijn, leg je op de computer vast.

### Artikelen

Tik op Verkoop › **Artikelen** of scan het etiket op het schap. Met **Opslaan in voorraad** en **Uitnemen** wijzig je
de voorraad, met **Tellen** zet je hem op het getelde aantal. **Ongedaan maken** in de **Geschiedenis** draait een
boeking terug. **Opslagplaats** en **Minimumvoorraad** wijzig je door erop te tikken, **Etiket** drukt er een af.

Raakt de voorraad krap, dan staat het artikel onder **Bijprinten**. **Inplannen** zet de print in het printplan.
Nieuwe artikelen maak je op de computer aan, daar koppel je ze ook aan hun printbestand, zie [Voorraad en
opslagplaats](README.md#voorraad-en-opslagplaats).

## 7. Instellingen

Links staan de onderdelen, rechts stel je in:

- **Printers:** toevoegen en instellen, plus je eigen netwerkcamera’s.
- **Meldingen:** per gebeurtenis of computer en telefoon zich melden, en **Ook als de telefoon-app dicht is** via ntfy.
  Meer onder [Meldingen](README.md#meldingen).
- **Scherm en weer:** startscherm, eigen logo, licht of donker, **Kleuren** kleurrijk of neutraal, **Uiterlijk van de
  spoel** origineel of doorzichtig, helderheid (Touch Display 2) en **Scherm 180° draaien**. Voor het rustscherm: je
  plaats voor het weer (gegevens van Open-Meteo.com), de animatie en wanneer **Scherm uit** ingaat, desgewenst **Ook
  tijdens het printen**.
- **Geluiden:** voor “klaar” en “fout”, ook eigen geluiden van de USB-stick.
- **Kosten** en **Registratie:** gelden op het hoofdapparaat. Onder **Registratie** staan ook **Rusttijd** en
  **Wisseltijd** voor het printplan.
- **Labelprinter:** een Brother QL via USB of een andere, zoals Dymo LabelWriter, Zebra of een printer in het netwerk.
  Bij vellen leg je met **Beginnen bij etiket** vast waar het begint.
- **Computers en telefoons:** **Hoofdapparaat**, gekoppelde apparaten en **Telefoon koppelen**. Onder **Printbestanden
  van de computer** koppel je een computer die het station de bestanden uit Bambu Studio en OrcaSlicer stuurt. Is
  FilMaNH daar al met het station verbonden, dan gaat dat vanzelf.
- **Gegevens:** **Back-ups**, **Export en import**, **Spoolman** en de filament-**Catalogus**.
- **Systeem:** wifi, land en tijd, taal, **NFC-lezer**, updates, **Opnieuw starten** en **Uitschakelen**.

Het eigen logo (PNG, JPG, WebP of SVG) komt **Van USB-stick** of uit FilMaNH op de computer onder Instellingen ›
Station. Vanaf de computer kan dat alleen als het station het hoofdapparaat is.

## 8. USB-stick

Alles wat het station naar een stick schrijft, komt in de map \`FilMaNH-Station\`: back-ups, export, spoelen en
geschiedenis (CSV), documenten (pdf) en de diagnose voor een foutmelding.

Van de stick lezen kan het printbestanden om te controleren, spoellijsten (CSV), eigen geluiden, je logo en, als
hoofdapparaat, een export. Een spoellijst importeer je onder Instellingen › Gegevens › **Export en import**, met
hetzelfde voorbeeld en dezelfde kolomtoewijzing als in FilMaNH op de computer.

## 9. Alleen op de computer

Sommige dingen vragen om een toetsenbord en ruimte en kunnen daarom alleen met FilMaNH op de computer:

- offertes en facturen schrijven, aanmanen, annuleren
- klanten, artikelen en opdrachten aanmaken en bewerken
- uitgaven, terugkerende facturen, btw, archief en DATEV
- bedrijf en briefpapier instellen
- modellen toevoegen, repareren en in de slicer openen

Tik je op het station op zo’n knop, dan vertelt het je waar je verder kunt. Heb je nog geen FilMaNH op de computer,
dan toont het een QR-code voor de gratis download voor Mac en Windows.
`;export{e as default};