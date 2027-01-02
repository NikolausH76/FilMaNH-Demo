var e=`# FilMaNH – Manuale

FilMaNH sa quanto filamento resta sulle tue bobine. Dopo ogni stampa scala da solo il consumo. Il programma gira sul
tuo computer, senza account e senza cloud.

Sei qui per la prima volta? Per cominciare basta l’[Avvio rapido](#avvio-rapido). Tutto il resto lo cerchi quando ti
serve.

- [Avvio rapido](#avvio-rapido)

1. [Installazione](#1-installazione)
2. [Prima configurazione](#2-prima-configurazione)
3. [Come funziona FilMaNH](#3-come-funziona-filmanh)
4. [Panoramica](#4-panoramica)
5. [Bobine](#5-bobine)
6. [Stampanti](#6-stampanti)
7. [Controlla file di stampa](#7-controlla-file-di-stampa)
8. [Piano di stampa](#8-piano-di-stampa)
9. [Cronologia](#9-cronologia)
10. [Progetti](#10-progetti)
11. [Modelli](#11-modelli)
12. [Statistiche](#12-statistiche)
13. [Acquisti](#13-acquisti)
14. [Vendite](#14-vendite)
15. [Impostazioni](#15-impostazioni)
16. [In background](#16-in-background)
17. [Tastiera e scanner](#17-tastiera-e-scanner)
18. [Dati e privacy](#18-dati-e-privacy)
19. [Domande frequenti](#19-domande-frequenti)

---

## Avvio rapido

In cinque passi alla prima stampa che fa i conti da sola:

1. **Installa e avvia.** Stampanti e computer devono essere nella stessa rete. Trovi i dettagli in
   [Installazione](#1-installazione).
2. **Aggiungi le stampanti.** Al primo avvio FilMaNH le cerca da solo. Tu le confermi una per una.
3. **Inserisci le bobine.** Le bobine Bambu con RFID vengono riconosciute quando le carichi. Per tutte le altre fai
   clic su **Nuova bobina** e scrivi per esempio «sunlu petg bianco». Al resto pensa il catalogo.
4. **Assegna le bobine.** Fai clic su uno slot della stampante e scegli quale bobina contiene.
5. **Stampa come sempre.** Quando la stampa è finita, il consumo è già addebitato.

Non devi impostare altro. Ti conviene lasciare FilMaNH aperto in background, così non gli sfugge nessuna stampa. Se
preferisci farti mostrare tutto, avvia il **Tour**: al primo avvio o più tardi in Impostazioni › **Aiuto**.

**E poi?**

| Voglio … | Lo trovi qui |
|---|---|
| sapere se il filamento basta per una stampa | [Controlla file di stampa](#7-controlla-file-di-stampa) |
| vedere quanto è costata una stampa | [Cronologia](#9-cronologia) e [Costi](#costi) |
| pianificare più stampe | [Piano di stampa](#8-piano-di-stampa) |
| avere scorte precise | [Pesare](#pesare) |
| mettere etichette o tag NFC sulle bobine | [Etichette](#etichette) |
| ordinare i miei modelli 3D | [Modelli](#11-modelli) |
| usare il telefono | [iPhone](iphone.md) e [Android](android.md) |
| scrivere fatture | [Vendite](#14-vendite) |
| capire cosa non funziona | [Domande frequenti](#19-domande-frequenti) |

## 1. Installazione

La versione attuale è su GitHub in [Releases](https://github.com/NikolausH76/FilMaNH/releases/latest).

**Mac** (Apple Silicon e Intel): apri \`FilMaNH….dmg\` e trascina FilMaNH nella cartella «Applicazioni». Al
primo avvio macOS chiede se vuoi aprire un’app scaricata da internet. Apple l’ha controllata, puoi confermare.

Non avviare FilMaNH direttamente dal DMG: da lì gli aggiornamenti non funzionano. Se è già successo, nella panoramica
trovi il pulsante **Sposta in Applicazioni**.

**Windows 10 e 11** (64 bit): avvia \`FilMaNH….exe\`. Se Windows avvisa «PC protetto da Windows», fai clic su
**Ulteriori informazioni** e poi su **Esegui comunque**. Non servono diritti di amministratore.

**Sulla stampante** non c’è nulla da cambiare con Bambu Lab e con la Snapmaker U1. Anycubic, la Elegoo Centauri Carbon
2 e quasi sempre anche Flashforge hanno bisogno della modalità LAN, vedi [Altre
stampanti](#altre-stampanti-sperimentale).

**Firewall:** se ce n’è uno tra il computer e la stampante Bambu, devono essere aperte queste porte: 8883 (stato), 990
(file di stampa) e, per la videocamera, 322 (video) o 6000 (immagini singole).

## 2. Prima configurazione

Al primo avvio FilMaNH ti propone un **Tour**. Configura tutto insieme a te e poi ti mostra ogni area. Il punto di cui
si parla riceve una cornice e una voce lo spiega in tedesco o in inglese. L’altoparlante la disattiva, con le frecce
vai avanti e indietro, Esc chiude il tour.

Poi FilMaNH cerca le stampanti nella rete e per ognuna ti chiede se è tua.

![Stampante trovata](images/02-setup-suche.png)

- **Codice di accesso:** FilMaNH lo prende da Bambu Studio o OrcaSlicer, se uno dei due è configurato sul computer.
  Altrimenti lo trovi sulla stampante in **Impostazioni › WLAN**.
- **Password** (solo Prusa): la trovi sulla stampante in **Impostazioni › Rete › PrusaLink**.
- **Prezzo di acquisto:** facoltativo. Serve a FilMaNH per contare nei costi anche l’usura della stampante.
- **Nessuna stampante trovata?** Forse si trova in un’altra rete, per esempio quella dei dispositivi smart home.
  Inserisci allora la rete, ad es. \`192.168.2\`, oppure direttamente l’indirizzo IP della stampante.

Se sulla scheda SD ci sono già delle stampe, decidi tu che cosa farne:

![Stampe sulla scheda SD](images/03-setup-karte.png)

- **Inizia da ora:** le vecchie stampe restano fuori.
- **Aggiungi le stampe precedenti alla cronologia:** le vedi nella cronologia e in Modelli. Alle bobine non viene
  addebitato nulla e nelle statistiche non contano.

Alla fine FilMaNH chiede il **Prezzo elettricità** e propone **Avvia all’accesso**. Ti conviene dire di sì, così non
gli sfugge nessuna stampa.

Non hai tempo? **Configura più tardi** salta tutto. Puoi riprendere quando vuoi in Impostazioni › Stampanti.

## 3. Come funziona FilMaNH

**Ogni bobina ha un numero**, #001, #002 e così via, e un residuo. Se è nell’AMS o sul supporto esterno, è assegnata a
quello slot. Le bobine Bambu con RFID le assegna FilMaNH da solo. Per tutte le altre chiede una volta di quale bobina
si tratta.

**Dopo ogni stampa arriva l’addebito.** FilMaNH legge dal file di stampa quanto filamento è uscito da ogni slot e lo
scala dalla bobina. Lo spurgo per i cambi colore è compreso. Se annulli una stampa, conta solo ciò che è stato
consumato fino a quello strato. Se la stampante non comunica lo strato, FilMaNH fa una stima in base al tempo di
stampa.

**Se il computer era spento**, FilMaNH recupera le stampe all’avvio successivo, e anche dopo la sospensione. Per ciò
che non si può chiarire con certezza ti fa una domanda, e basta un clic.

**Non addebitata?** Se a una stampa mancava la bobina o non è chiaro com’è finita, in cima a ogni pagina resta un
banner rosso **Non addebitata** finché non l’hai chiarita. Ricevi anche una notifica.

**Pesare dà il valore esatto.** Dalle tue pesate FilMaNH impara di quanto il consumo reale si discosta dal calcolo.
Dalla seconda pesata in poi ne tiene conto per ogni filamento. Se davanti a un peso c’è **ca.**, il valore è stimato.

Due casi particolari, se vuoi approfondire:

- **Stampante non raggiungibile dopo il riavvio:** FilMaNH si basa allora sull’inizio e sulla durata prevista. Quando
  la fine è passata da un pezzo, addebita la stampa. Se poi la stampante comunica qualcosa di diverso, corregge
  l’addebito.
- **Due filamenti del file nello stesso slot:** la stampante salta il cambio, spurgo compreso, quindi FilMaNH non lo
  addebita. Una torre di spurgo viene stampata lo stesso e conta.

## 4. Panoramica

![Panoramica](images/01-uebersicht.png)

Qui vedi a colpo d’occhio che cosa è in corso e che cosa aspetta te.

**Stampanti:** quelle in funzione sono in alto, in grande, con avanzamento, tempo rimanente, fine e costi stimati. Se
qualcosa non va, lo leggi subito sotto: materiale sbagliato, colore diverso o una bobina che non basta. Gli anelli
sono le tue bobine nell’AMS, ognuna nel suo colore. Un anello tratteggiato significa che c’è del filamento, ma FilMaNH
non sa di quale bobina. Fai clic sulla stampante per aprirla. La lampadina accende la luce, la videocamera mostra
l’[immagine dal vivo](#immagine-dal-vivo).

**È venuto bene?** FilMaNH lo chiede dopo ogni stampa completata. Di più in [Dettagli della
stampa](#dettagli-della-stampa).

**Numeri in sintesi** e **Stampate di recente** portano con un clic a bobine, statistiche e cronologia.

**Da fare** raccoglie tutto ciò che ha bisogno di te, con le cose più urgenti in cima. Ogni voce ha già il suo
pulsante:

- stampe non addebitate o con [fine sconosciuta](#fine-sconosciuta)
- slot che contengono qualcosa di diverso da quanto registrato ([confronto](#confronto-con-la-stampante))
- bobine da asciugare, quasi vuote o senza prezzo
- bobine Bambu il cui valore RFID si discosta dal residuo calcolato di 15 punti percentuali o più
- [manutenzione](#manutenzione) da fare
- nelle vendite: dichiarazioni fiscali, fatture passive da pagare, solleciti, consegne dei prossimi 7 giorni, fatture
  ricorrenti e promemoria

### Personalizza la panoramica

![Personalizza la panoramica](images/01b-anpassen.png)

La panoramica è tua. Fai clic destro sulla pagina e scegli **Personalizza la panoramica**, oppure usa il pulsante in
fondo.

- **Spostare:** trascina una scheda nel nuovo posto, anche nell’altra colonna. Con la tastiera: seleziona la scheda,
  poi usa le frecce.
- **Nascondere:** fai clic sul meno o trascina la scheda in basso nella barra.
- **Aggiungere:** fai clic sulla scheda nella barra. Lì trovi anche **Piano di stampa**, **Da stampare**, **Quasi
  vuota**, **Costi al mese** e **Fatture aperte**. Le schede che al momento non hanno nulla da mostrare compaiono solo
  quando c’è qualcosa.
- **Riordinare la barra laterale:** il meno accanto a una pagina la nasconde. I suoi dati restano. **Panoramica** e
  **Impostazioni** ci sono sempre.

**Fine** conclude le modifiche, **Reimposta** ripristina la disposizione originale. Vale solo per questo computer.

### Gioco

![Gioco](images/90-spiel.png)

La stampa dura ancora quattro ore? Nella barra laterale, sotto **Passatempo**, ti aspetta un gioco: Lola, Mandy e Rico
portano il filamento alla stampante e tengono lontani dalla stampa topolini di polvere, falene e spaghetti. Ha 18
livelli in tre officine ed è ancora una versione alfa.

| Tasto | Che cosa succede |
|---|---|
| **Frecce** o **WASD** | camminare, spingere le bobine |
| **Spazio** | saltare, di nuovo in aria per una capriola |
| **X** | afferrare, costruire, tirare |
| **1**, **2**, **3** | cambiare personaggio |
| **Esc**, **M** | pausa, audio disattivato |

Funziona anche un controller. Ogni livello ha tre stelle: una per il traguardo, una per quattro avanzi di filamento su
cinque e una per il regalo. Al **Banco da lavoro**, nella stanza dei livelli, scambi gli avanzi di filamento con dei
miglioramenti.

Nelle cornici sono appese le tue ultime stampe. Il gioco non cambia nulla in bobine, cronologia e stampanti. Se non ti
serve, lo nascondi in [Personalizza la panoramica](#personalizza-la-panoramica).

## 5. Bobine

![Bobine](images/05-spulen.png)

Il tuo scaffale dei filamenti sullo schermo. Le bobine hanno l’aspetto di quelle dei loro produttori e l’avvolgimento
mostra quanto filamento resta. Fai clic su una bobina e a destra vedi tutto ciò che la riguarda.

In alto cerchi e filtri. **Piena** significa che da quella bobina non è ancora stato stampato nulla. Lì accanto, a
destra, passi da **Griglia** a **Elenco** e scegli tra due tipi di bobina: **Originale** le mostra come quelle del
produttore, **Trasparente** le rende tutte trasparenti. Così vedi quanto resta anche sulle bobine di cartone.

L’icona della stampante in alto stampa le etichette di tutte le bobine che vedi in quel momento. Se ci sono bobine
nuove ancora senza etichetta, compare **Etichette mancanti** e stampa solo quelle.

**Modificarne più di una insieme:** Fai clic sulla spunta in alto e poi sulle bobine; con il tasto Maiusc, file intere.
Nella barra in basso cambi la posizione, stampi etichette, le segni come asciugate o le archivi. Negozio, data di
acquisto e prezzo sono sotto **Altro …**.

**Da un elenco:** **Importa …** nel menu **…** in alto legge un file CSV: il tuo elenco di Excel o Numbers (salvalo lì
come CSV) oppure l’esportazione di Spoolman o Bambuddy. FilMaNH riconosce le colonne dal titolo e in **Colonne** puoi
assegnarle tu. Serve solo il filamento o il materiale. Se il catalogo lo conosce, aggiunge codice colore, densità e peso
a vuoto. L’anteprima mostra il risultato. Quello che hai già viene escluso, a meno che tu non lo selezioni. Le bobine
esistenti non cambiano. **Esporta come CSV …** salva le bobine che vedi in quel momento.

### Nuova bobina

![Nuova bobina](images/04-neue-spule.png)

Scrivi nel campo di ricerca che cosa c’è sulla bobina, ad es. «sunlu petg bianco». In alto compaiono i filamenti che
hai già avuto, sotto il **Catalogo** con più di 7.000 tipi. Con la scelta sono già compilati colore, peso netto e peso
a vuoto. Ci sono anche i tuoi profili filamento di Bambu Studio e OrcaSlicer. Se il tuo non c’è da nessuna parte, usa
**Senza catalogo** e inseriscilo tu.

Tutto il resto è facoltativo:

- **Prezzo:** così FilMaNH conosce i costi delle tue stampe.
- **Quantità:** con 3 nascono tre bobine, ognuna con il proprio numero.
- **Residuo attuale:** per le bobine già iniziate. Se lo lasci vuoto, la bobina è piena.
- **Bobina vuota:** il peso a vuoto del catalogo. Se non è corretto, inserisci quello giusto. FilMaNH lo ricorda per
  ogni nuova bobina di questo filamento, anche in altri colori. Le bobine già presenti restano come sono.
- **Numero:** se non scrivi nulla, la bobina riceve il prossimo numero mai usato. Se hai un tuo sistema, lo inserisci
  tu. I numeri delle bobine vuote e archiviate si possono riusare. Con più bobine il numero inserito vale per la
  prima, le altre prendono i successivi liberi.

Se al computer è collegata una bilancia, il pulsante accanto al campo ne prende il peso. In **Residuo attuale**
FilMaNH sottrae subito il peso a vuoto.

![Scegli un colore](images/04c-farbe.png)

Senza catalogo scegli il **Colore** tra più di 80 colori di filamento, da **Opaco** a **Seta** fino a **Galaxy**,
oppure lo componi tu. **+** aggiunge fino a otto colori per i filamenti sfumati.

**Ancora più veloce: codice a barre o link del negozio.** Entrambi vanno nel campo di ricerca.

- **EAN:** scansiona o digita il codice a barre sulla bobina o sulla scatola. La prima volta scegli il filamento
  corrispondente. Poi FilMaNH lo riconosce e compila anche prezzo e negozio dell’ultima volta.
- **Link del negozio:** FilMaNH legge nome, prezzo e negozio dalla pagina del prodotto e propone i filamenti adatti.
  Non funziona con tutti i negozi, alcuni non forniscono questi dati.

![Link del negozio](images/04b-shop-link.png)

Una volta creata la bobina, puoi stampare subito la sua etichetta. Le bobine Bambu con RFID non devi nemmeno crearle:
basta caricarle.

### Dettagli della bobina

![Bobina](images/06-spule.png)

A destra trovi residuo, posizione, prezzo e la cronologia con ogni addebito. Un clic sulla posizione la cambia,
**Altro** mostra gli altri dati.

**Addebito sbagliato?** Fai clic sulla voce nella cronologia. Pesate e correzioni le annulli lì con **Annulla**, le
stampe nella stampa stessa con **Annulla addebito**.

**Consuma i residui** compare quando la bobina è quasi vuota o scende sotto il 30 %. Mostra modelli a un solo colore,
nello stesso materiale, che hai già stampato e per cui il filamento rimasto basta ancora.

![Menu della bobina](images/07-spule-mehr.png)

Nel menu **…** ci sono le altre azioni. Alcune hanno più effetto di quanto sembri:

- **Modifica:** marca, prodotto, materiale e colore valgono per tutte le bobine di questo filamento, e così la
  **Valutazione** a stelle. Prezzo, posizione e numero valgono solo per questa. Se cambi il numero, la bobina ha
  bisogno di una nuova etichetta e torna in **Etichette mancanti**.
- **Aggiungi foto:** mostra il colore reale, anche qui per tutte le bobine di questo filamento.
- **Archivia:** per le bobine vuote. Cronologia e costi restano. **Ripristina** la riporta indietro. Se nel frattempo
  un’altra bobina ha il suo numero, ne riceve uno nuovo.
- **Elimina** rimuove una bobina per sempre, per esempio una creata per sbaglio. Si può fare solo finché nessuna
  stampa della cronologia le è addebitata.

**Prezzo inserito solo dopo?** FilMaNH ricalcola allora i costi delle stampe già addebitate. Se cambi un prezzo che
c’era già, i costi restano come sono, a meno che tu non spunti **Ricalcola i costi delle stampe passate con il nuovo
prezzo**.

### Pesare

![Pesa](images/08-wiegen.png)

Pesa la bobina intera, rocchetto compreso, e inserisci il peso. FilMaNH sottrae il peso a vuoto e registra il resto.
Se il valore è molto diverso da quello calcolato, te lo segnala. Forse manca una stampa, oppure il peso a vuoto non è
giusto.

Se il peso a vuoto non è noto, inseriscilo prima in **Modifica** alla voce **Bobina vuota**. Se lo correggi più tardi,
FilMaNH ricalcola a partire dall’ultima pesata.

**Con una bilancia USB** (ad es. Dymo M5) il peso compare da solo nel campo. **Applica** funziona appena la bilancia è
stabile. Puoi comunque digitarlo tu. Non c’è nulla da configurare, e non importa se la bilancia mostra grammi o once.
Le bilance Dymo si spengono dopo 3 minuti: basta premere il loro tasto. Su Windows non è ancora stato provato con una
bilancia vera.

**Senza bilancia**, **Correggi residuo** nel menu **…** imposta direttamente il residuo.

### Etichette

![Etichette](images/09-etiketten.png)

Sull’etichetta ci sono numero, colore, marca e prodotto, più un codice QR. Se lo scansioni, si apre la bobina.
**Aperta** resta vuoto sulle bobine nuove, per scriverlo a mano. In **Sull’etichetta** aggiungi altri dati, come
temperatura di stampa, posizione o **Residuo** attuale.

In **Stampa tramite** scegli la stampante:

- **Brother QL via USB** (sul Mac, ad es. QL-570): FilMaNH stampa senza driver e riconosce il rotolo inserito. Se il
  formato non corrisponde, te lo dice invece di stampare male.
- **Ogni altra stampante** che il tuo computer conosce: stampanti di etichette di Brother, Dymo, Niimbot, Phomemo,
  Zebra o Rollo, ma anche la stampante da ufficio con i fogli di etichette.
- **Finestra di stampa del sistema …** ti serve per esempio per salvare un PDF. Lascia lì la scala al 100 %.

![Fogli di etichette](images/09b-etiketten-bogen.png)

In **Layout** trovi rotoli di etichette e fogli di Avery Zweckform, Herma e Avery (US Letter) con i loro codici
prodotto. Se nessuno va bene, con **Formato personalizzato …** crei il tuo. Se un foglio è già iniziato, **Inizia
dall’etichetta** permette di finirlo. Prima del primo foglio conviene una prova su carta normale con **Stampa i
bordi**. L’anteprima mostra esattamente ciò che esce dalla stampante.

**Tag NFC:** con questi basta avvicinare il telefono alla bobina. Puoi scriverli con le app per telefono e con la
stazione dotata di lettore NFC. Per altre app NFC, **Tag NFC** nel menu **…** mostra il contenuto come codice QR, nel
formato aperto OpenSpool. **Mostra subito dopo l’aggiunta** apre la finestra dopo ogni nuova bobina.

Le bobine con chip di fabbrica nel formato aperto OpenPrintTag, ad es. Prusament, si aggiungono con il telefono:
avvicinalo al chip e tocca **Crea nuova bobina**.

### Umidità

Il filamento aperto assorbe umidità. FilMaNH ti ricorda di asciugarlo:

| Materiale | Avviso dopo |
|---|---|
| PETG, PCTG, PET | 30 giorni |
| TPU, TPE | 14 giorni |
| PA, PPA, PC, PVA, BVOH | 7 giorni |

Il tempo si conta dall’apertura o dall’ultima asciugatura. Se la bobina è in un AMS con meno del 20 % di umidità,
l’avviso non compare. **Asciugata** azzera il tempo.

## 6. Stampanti

![Stampante](images/10-drucker.png)

Ogni stampante ha la sua pagina, che apri dalla barra laterale. Durante la stampa vedi il pezzo crescere in 3D, nei
colori delle tue bobine. Lo strato in corso è incandescente. Il resto appare sopra come un ologramma blu. Se stai
guardando quando la stampa finisce, il pezzo si ricostruisce ancora una volta in timelapse.

La telecamera gira da sola attorno al modello e ogni tanto vola fino all’ugello. Trascina per ruotare il modello, usa
la rotellina del mouse per ingrandire, fai doppio clic per ripristinare la vista. Se il tuo computer è troppo lento,
FilMaNH mostra una vista più semplice.

Sotto trovi i filamenti della stampa con le loro bobine. Se in uno slot ce n’è un’altra, fai clic e scegli quella
giusta.

![Temperatura](images/10e-temperatur.png)

**Temperatura** mostra ugello, piatto e camera dall’inizio della stampa, su H2D e H2C entrambi gli ugelli. Passa il
mouse su una curva per vedere valore e ora. Quello che la stampante non comunica non compare. Dopo la stampa resta
visibile finché tutto si è raffreddato.

**Il tempo rimanente è quasi sempre più preciso che sulla stampante.** FilMaNH impara dalle tue stampe quanto dura la
preparazione, e dal 10 % in poi si accorge se la stampa procede più veloce o più lenta del previsto. Allora accanto
compare **ricalcolato**. Passaci sopra con il mouse e vedi il valore della stampante. Per ogni stampante comincia dopo
tre stampe, e solo se lì è dimostrato che è più preciso.

**All’avvio FilMaNH controlla la stampa** e ti avvisa in caso di:

- **Materiale sbagliato o colore diverso** rispetto al file di stampa. **Assegna bobina** corregge lo slot, **Ignora**
  nasconde l’avviso per questa stampa.
- **Una bobina che non basta.** Vedi a che ora sarà vuota e se nell’AMS c’è una bobina di riserva.
- **Filamento abrasivo su un ugello tenero.** Fibra di carbonio, fibra di vetro e glow consumano l’acciaio inox e
  l’ottone, meglio un ugello temprato.

![AMS](images/11-drucker-ams.png)

Più in basso vedi la stampante e l’AMS con dentro le tue bobine, insieme a umidità, temperatura e un’eventuale
asciugatura in corso. Fai clic su uno slot per [assegnare una bobina](#assegnare-una-bobina), oppure trascinala lì da
**Bobine sullo scaffale**. Seguono l’umidità degli ultimi 7 giorni, la bobina esterna, la
[manutenzione](#manutenzione) e le ultime stampe.

**Non connessa?** FilMaNH verifica da solo la causa e in alto nella pagina ti dice cosa fare: stampante spenta, rete
sbagliata, codice di accesso errato o file di stampa bloccati. Un nuovo codice lo inserisci direttamente lì.

Alcune stampanti hanno delle particolarità:

- **H2D e H2C** hanno due supporti esterni, a sinistra e a destra. Se uno è vuoto, non viene mostrato.
- **H3C:** l’AMS 3H mostra nove slot, gli ingressi esterni si chiamano da **esterno 1** a **esterno 9**.
- **P3C** con AMS 3P (sette slot) è già integrata, ma non è ancora stata verificata su un dispositivo reale.
- **Ugelli di dimensioni diverse:** la dimensione è indicata accanto allo slot, ad es. «7 · ⌀ 0,6». Sulla H3C non è
  ancora stato verificato con ugelli misti.

### Immagine dal vivo

![Live](images/10c-live.png)

**Live** in alto a destra mostra ciò che vede la videocamera. X1, H2D, H2S, H2C e P2S inviano un video, A1, A1 mini,
P1P e P1S immagini singole. Per il video, sulla stampante deve essere attivo **LAN Mode Liveview**. Di fabbrica è
spesso disattivato, in quel caso FilMaNH te lo segnala.

Un clic sull’immagine la sgancia: continua in una piccola finestra separata mentre fai altro. Trascinala dove vuoi. Un
clic nella finestra apre il suo menu con **Sempre in primo piano** e **Chiudi**. In basso nella finestra ci sono tempo
rimanente, strato e tempo fino al prossimo cambio colore, e ogni dato si può nascondere. **Riporta nel programma** fa
rientrare l’immagine.

### Telecamere

![Telecamere](images/10f-kameras.png)

**Telecamere**, nella barra laterale, mostra tutte le stampanti insieme. Un clic su un’immagine apre la stampante,
**Schermo intero** riempie tutto lo schermo. La voce compare da due telecamere in poi; prima apri la pagina in
Impostazioni › **Stampanti**. Le telecamere sono attive solo mentre le guardi.

Con **+** aggiungi una tua telecamera di rete. L’indirizzo è nel manuale o nell’app della telecamera: \`rtsp://\` per il
video (H.264), \`http://\` per le immagini (MJPEG o JPEG). Non è ancora stato provato con una telecamera vera.

### Luce e memoria

**Luce** accende e spegne la luce interna, se la stampante ne ha una.

**Memoria** mostra che cosa c’è sulla scheda SD o nella stampante: registrazioni della videocamera, timelapse e file
di stampa. Con **Elimina …** liberi spazio, per un’intera categoria o per singoli file. FilMaNH chiede prima conferma
ed elimina solo se la stampante è connessa e non sta stampando. I file di sistema e i log non li tocca mai. I
timelapse delle tue stampe li salva prima sul computer, e così i file di stampa se **Conserva i file di stampa** è
attivo. Se il limite di spazio è raggiunto, elimina senza salvare. **salvato in FilMaNH** significa che il file è già
sul tuo computer.

Per il resto FilMaNH non comanda nulla sulla stampante, solo con alcune marche accende la videocamera per l’immagine
dal vivo. Non avvia stampe e non cambia temperature.

### Snapmaker U1

![Snapmaker U1](images/10d-u1.png)

La U1 funziona con il firmware originale e con l’Extended Firmware. FilMaNH la trova nella rete, altrimenti basta il
suo indirizzo IP. Non serve un codice di accesso. Solo se nell’Extended Firmware è attivo «Require Login», FilMaNH
chiede la **Chiave API**. La connessione passa dalla porta 80 o 7125.

- **Testine:** le quattro testine si chiamano da **T1** a **T4**, ognuna con la sua bobina. Le bobine Snapmaker con
  chip le crea FilMaNH da solo quando le carichi.
- **Addebito:** ogni filamento viene scalato dalla bobina della testina che l’ha stampato. Se una bobina finisce e la
  U1 continua con un’altra testina (Auto-Refill), FilMaNH divide il consumo tra le due.
- **Le stampe fatte mentre FilMaNH era chiuso** arrivano dalla cronologia della U1. Quelle completate vengono
  addebitate, quelle annullate compaiono in [Fine sconosciuta](#fine-sconosciuta).
- **Live:** fluido con l’Extended Firmware, a 25 immagini al secondo. Con il firmware originale circa un’immagine al
  secondo.
- **Timelapse:** FilMaNH non li scarica dalla U1.

**Con Spoolman:** se la tua U1 comunica le sue bobine a Spoolman (Extended Firmware), FilMaNH le riprende per ogni
testina. Quelle che non conosce ancora le crea. Se anche FilMaNH è collegato allo stesso Spoolman, il consumo conta
comunque una volta sola. I tag NFC che assegni in FilMaNH compaiono poi anche in Spoolman, dove li cerca l’Extended
Firmware. Come si configura il collegamento è spiegato in [Spoolman](#spoolman).

### Altre stampanti (sperimentale)

FilMaNH legge anche stampanti Klipper, Creality, Prusa, Anycubic, Elegoo e Flashforge. Questi collegamenti si basano
sui sorgenti di progetti aperti e sono verificati nel simulatore, ma non ancora su un dispositivo reale. Hai una di
queste stampanti? Allora ci aiuta un breve [riscontro](https://github.com/NikolausH76/FilMaNH/issues).

**Che cosa ti serve:**

| Marca | Modelli | Da attivare sulla stampante | FilMaNH chiede |
|---|---|---|---|
| Klipper | tutte quelle con Moonraker, ad es. Qidi, Sovol, Voron, Elegoo Neptune 4 | nulla | chiave API, se serve un accesso |
| Creality | famiglie K1 e K2, Hi, Ender-3 V3, K3 | nulla | nulla |
| Prusa | MK3.5, MK3.9, MK4/MK4S, MINI, XL, CORE One | nulla | password in **Impostazioni › Rete › PrusaLink** |
| Anycubic | Kobra 3, Kobra 4, Kobra S1, Kobra X | **modalità LAN** | nulla |
| Elegoo | Centauri Carbon | nulla | nulla |
| Elegoo | Centauri Carbon 2 | **modalità LAN** | codice di accesso, se impostato |
| Flashforge | Adventurer 5M e 5M Pro, AD5X, Creator 5 e 5 Pro, Guider 4 | quasi sempre **modalità LAN** | codice di accesso («Check Code», 8 caratteri) |

**Attenzione alla modalità LAN:** finché è attiva, l’app del produttore e la stampa tramite il suo cloud non
funzionano. Con un firmware recente Anycubic toglie inoltre la stampante dal tuo account, e non la rimette quando
disattivi la modalità. La trovi sulla stampante in **Impostazioni › Rete › Modalità LAN**, con Flashforge nelle
impostazioni di rete. Lì c’è anche il Check Code.

**Che cosa ottieni** (senza sistema di cambio il posto si chiama **esterno**):

| Marca | Posti | Consumo | Luce | Live |
|---|---|---|---|---|
| Klipper | **Testine**, **MMU** (Happy Hare), **AFC**, **QIDI Box** | dal file di stampa | se un’uscita ha un nome da luce, ad es. \`caselight\` | prima videocamera in Moonraker |
| Creality | CFS da **A** a **D** | dall’elenco dei file della stampante | se la stampante ne segnala una | solo firmware meno recente, immagini fisse |
| Prusa | **MMU**, sulla XL **Testine** | dal file di stampa | no | no |
| Anycubic | **ACE** da **Slot 1** a **4** | dalla stampante, spesso solo dopo la fine | solo Kobra S1 | sì, dopo qualche secondo |
| Elegoo | **Canvas** da **Slot 1** a **4** | poco dopo la fine | sì | sì |
| Flashforge | AD5X: **IFS** da **Slot 1** a **4**, Creator 5: **Testine** | dalla stampante | 5M Pro e Creator 5 | se c’è una videocamera |

Buono a sapersi:

- **Le stampe annullate** le stima FilMaNH, se la stampante non comunica lo strato: con Creality e Flashforge in base
  all’avanzamento, con Prusa in base al tempo di stampa.
- **Da inserire a mano** è il consumo con Elegoo per i file da chiavetta USB, e con la Creator 5 quando è possibile
  più di una bobina. Lei indica solo il totale.
- **Se FilMaNH era chiuso,** con Klipper, Creality ed Elegoo recupera le stampe dalla cronologia della stampante.
  Prusa, Anycubic e Flashforge non ne tengono una. Una stampa annullata sulla Centauri Carbon 2 compare poi in [Fine
  sconosciuta](#fine-sconosciuta).
- **Videocamera:** se con Anycubic, Elegoo o Flashforge è spenta, FilMaNH la accende per l’immagine dal vivo e poi la
  spegne di nuovo. La Anycubic accende intanto la sua luce. Se con Elegoo l’immagine non arriva, chiudi gli altri
  programmi che la mostrano. La stampante ammette solo pochi spettatori.
- **Memoria** mostra ed elimina i file di stampa con tutte tranne Flashforge, mai durante una stampa.
- **Spoolman** su una stampante Klipper funziona come con la [U1](#snapmaker-u1).
- La Kobra 2 e le Anycubic più vecchie non funzionano.

### Assegnare una bobina

![Assegna bobina](images/12-zuordnen.png)

Fai clic su uno slot e FilMaNH chiede: **Quale bobina c’è in questo slot?** In alto ci sono le bobine adatte, poi
quelle libere, infine quelle di altri slot. Se ne scegli una da un altro slot, si sposta qui. **Lo slot è vuoto**
toglie l’assegnazione.

Se FilMaNH non conosce ancora la bobina, **Nuova bobina …** la crea e la assegna subito. Funziona anche a stampa già
iniziata.

### Confronto con la stampante

![Confronto](images/11b-abgleich.png)

Le stampanti Bambu comunicano che cosa è impostato nei loro slot. Se non corrisponde alle tue bobine, FilMaNH te lo
chiede. I pulsanti sono già le risposte:

- **Quale bobina c’è dentro?** Materiale, colore o chip RFID sono diversi da quelli della bobina assegnata, oppure non
  ne è ancora assegnata nessuna. Fai clic su **C’è #…** o cerca quella giusta con **Altra bobina …**.
- **… è vuoto. Hai tolto …?** La stampante non vede più filamento. **Sì, tolta** toglie l’assegnazione, **È ancora
  dentro** la mantiene, ad es. se hai solo scaricato il filamento.

Con le bobine senza chip Bambu la stampante non può vedere il colore. Comunica solo ciò che è stato impostato sulla
stampante o nello slicer. La tua risposta vale finché non comunica qualcosa di nuovo.

### Manutenzione

![Manutenzione](images/10b-wartung.png)

Nella pagina della stampante c’è il suo piano di manutenzione. FilMaNH conta le ore di stampa e ti avvisa quando c’è
qualcosa da fare. Per cominciare propone, a seconda del modello:

| Attività | Intervallo |
|---|---|
| Controlla l’ugello, pulisci l’hotend | ogni 200 ore di stampa |
| Pulisci e lubrifica le guide, lubrifica le viti dell’asse Z | ogni 3 mesi |
| Controlla la tensione delle cinghie | ogni 6 mesi |
| Pulisci le barre in carbonio (X1 e P1) | ogni 30 giorni |
| Controlla il filtro dell’aria (stampanti chiuse) | ogni 6 mesi |

**Fatto** fa ripartire il conteggio da zero. **Cambia** adatta un’attività o la elimina, **Aggiungi attività** ne crea
una tua.

## 7. Controlla file di stampa

![Controlla file di stampa](images/13-druckdatei.png)

Il filamento basta? Lo scopri prima di stampare: dopo lo slicing esporta il piatto da Bambu Studio o OrcaSlicer come
\`.gcode.3mf\` e trascina il file sulla finestra di FilMaNH. Oppure fai clic su **Controlla file di stampa**.

FilMaNH ti mostra quali bobine bastano, quanto costa all’incirca la stampa e quanto dura. Se su questa stampante le
stampe durano di solito più o meno di quanto dice lo slicer, la durata prevista compare prima della sua.

Se leggi **bastano insieme**, nessuna bobina basta da sola, ma due uguali una dopo l’altra sì. Se il file ha più
piatti, li scegli in alto. **Prezzo di vendita** calcola quanto potresti chiedere per il pezzo, vedi
[Progetti](#10-progetti). **Pianifica …** mette la stampa nel piano di stampa.

## 8. Piano di stampa

![Piano di stampa](images/57-druckplan.png)

Il piano di stampa distribuisce le tue stampe sulle stampanti e ti dice che cosa viene dopo. FilMaNH si limita a
pianificare. Le stampe si avviano come sempre, nello slicer o sulla stampante.

**Pianificare una stampa:** trascina il file già elaborato dallo slicer (\`.gcode.3mf\`) sulla pagina o fai clic su
**Pianifica una stampa …**.

![Pianifica una stampa](images/58-einplanen.png)

Di’ a FilMaNH quante volte, entro quando, per quale ordine e se la stampa **può stampare di notte**. Vedi subito su
quale stampante e quando toccherebbe a lei, se è pronta in tempo e se il filamento basta. Se non hai ancora un file,
**Solo annotare** la mette da parte con un nome.

**Nella pagina** trovi:

- **Prossime stampe:** per ogni stampante la prossima stampa e se il suo filamento è già caricato. **Apri** la apre
  nello slicer.
- **Linea temporale:** una riga per stampante. Trascina una stampa in un altro punto o su un’altra stampante adatta.
  Resta lì finché non ci fai clic destro e scegli **Pianifica automaticamente**. **Elenco** mostra lo stesso per
  giorni.
- **Filamento per il piano:** quanto serve a tutte le stampe insieme e se basta.
- **Non ancora pianificati:** tutto ciò che hai annotato. **Scegli file …** aggiunge il file di stampa, **Pianifica**
  gli dà un orario.

Un clic destro su una stampa offre tutto il resto, ad es. **Modifica …**, **Segna come stampato** e **Rimuovi dal
piano**.

**Come vengono distribuite:** un file va solo su stampanti del modello per cui è stato preparato. Le stampe con una
scadenza hanno la precedenza. Nelle ore di riposo non ne inizia nessuna, ma una lunga può proseguire. Poi conta quale
filamento è già caricato e dove la stampante resta ferma per meno tempo. Se qualcosa ritarda, FilMaNH ricalcola. Ore
di riposo e tempo per il cambio si impostano in [Impostazioni › Stampanti](#stampanti).

**Si spuntano da sole:** quando avvii una stampa pianificata, FilMaNH la riconosce e la toglie dal piano appena è
finita. Se viene annullata, la ripianifica. La notifica alla fine di una stampa ti dice subito qual è la prossima.

## 9. Cronologia

![Cronologia](images/14-verlauf.png)

Tutte le stampe, giorno per giorno, con consumo e costi. Fai clic sull’immagine per vedere la stampa in 3D, o sulla
riga per tutti i dettagli. In alto filtri per periodo, esito, stampante e materiale. **CSV** esporta l’elenco per
Excel e simili.

**Elimina:** spunta le stampe, poi **Elimina** ed **Elimina davvero**. Spariscono anche file di stampa, foto e
timelapse. Il consumo resta addebitato alle bobine.

### Dettagli della stampa

![Stampa](images/15-druck.png)

**Immagini.** La foto grande è l’ultima immagine del timelapse. Per averla, **Timelapse** doveva essere attivo
all’invio della stampa. Stampanti come la P2S registrano anche senza timelapse, e FilMaNH prende allora l’ultima
immagine della registrazione. Le tue foto le trascini nella finestra o le aggiungi con **+**. **3D** mostra il modello
nei colori delle tue bobine.

**Timelapse.** Puoi riprodurlo e conservarlo con **Salva …**, sul Mac già in un formato che QuickTime riproduce. Se
manca ancora, **Cerca timelapse** lo recupera dalla stampante.

**Filamento e costi.** Per ogni bobina vedi quantità, scarto di spurgo e costi, divisi in materiale, elettricità e
macchina. Se leggi **Manca il prezzo**, una bobina non ha un prezzo. Il link accanto porta alla bobina.

**È venuto bene?** FilMaNH lo chiede dopo ogni stampa completata: nella panoramica, nella pagina della stampante e sul
telefono. **Scarto** la conta nelle statistiche come stampa fallita; senza risposta vale come riuscita. La domanda
sparisce con la stampa successiva, al più tardi dopo un giorno. Puoi disattivarla in [Rilevamento](#rilevamento).

**Che cos’altro puoi fare:**

- **Apri nello slicer** apre il file di stampa conservato. Se il modello viene da MakerWorld, **MakerWorld** porta lì.
- **Progetto** assegna la stampa a un [progetto](#10-progetti), **Prezzo di vendita** ne calcola un prezzo.
- **Segna come scarto** (menu **…**): il pezzo è inutilizzabile e nelle statistiche conta come stampa fallita.
- **Annulla addebito** (menu **…**) restituisce il consumo alle bobine. Dopo, FilMaNH addebita di nuovo solo quando
  fai clic su **Addebita**.

#### Se qualcosa non torna

**Non addebitata – scegli una bobina.** FilMaNH non sa da quale bobina scalare. O nello slot non ne era registrata
nessuna, o ci è stata messa solo dopo la stampa. Scegli quella giusta e fai clic su **Addebita**.

**Addebito alla bobina sbagliata.** Nel menu **…** scegli **Annulla addebito**, poi la bobina giusta, poi
**Addebita**. Può succedere con stampanti più vecchie come P1S e A1 mini, che comunicano solo all’avvio da quale slot
stampano. Se in quel momento FilMaNH non era aperto, prende la bobina registrata con lo stesso materiale e lo stesso
colore.

**File di stampa non disponibile.** Con **Inserisci consumo …** indichi tu bobina e grammi. Non serve aspettare: il
pulsante c’è già mentre FilMaNH continua a cercare, fino a 15 minuti dopo la stampa. Per le bobine Bambu FilMaNH
propone una quantità in base al valore RFID, che però è approssimativo. **Cerca di nuovo il file di stampa** nel menu
**…** fa un altro tentativo. Se hai già fatto la stessa stampa, FilMaNH prende i dati di allora e addebita da solo.
Nome, numero di strati e durata devono coincidere.

**Il file di stampa manca ogni volta.** Forse la stampante non salva i file inviati sulla chiavetta o sulla scheda. Su
X1, P2S e serie H2 è un interruttore di Bambu Studio: **Dispositivo › Opzioni stampa › Salva file inviati su
dispositivo esterno**. Se è spento, lo leggi nella pagina della stampante.

**La bobina è finita.** Se la stampante la segnala come esaurita, FilMaNH la porta a 0 g e la toglie dallo slot. Il
resto della stampa lo addebita alla successiva: la bobina di riserva nell’AMS o quella che carichi e assegni tu. Se la
bobina vuota mostra ancora un residuo, usa **Imposta residuo a 0**.

**Bobina cambiata durante la stampa.** Il filamento compare allora in sezioni, ogni bobina con i suoi strati. Ogni
sezione viene addebitata separatamente.

**Oggetti saltati.** Viene comunque addebitata l’intera quantità del file di stampa. Basta pesare una volta e le
scorte tornano giuste.

**La stampa si è interrotta.** Il motivo è in alto, tutti gli errori della stampante sono in **Messaggi della
stampante**.

### Fine sconosciuta

![Fine sconosciuta](images/16-druck-offen.png)

A volte FilMaNH non sa com’è finita una stampa, per esempio perché il computer era spento. Allora te lo chiede:
**Completata** oppure **Annullata …** con lo strato. Poi arriva l’addebito. Se ha trovato la stampa solo come file
sulla scheda SD, c’è anche **Non stampato**.

Perché succeda di rado, lascia FilMaNH aperto in background. Le stampe fatte per intero senza FilMaNH, con le
stampanti Bambu le trova solo tramite la scheda SD o la chiavetta USB nella stampante. Se non c’è né l’una né l’altra,
lo leggi nella pagina della stampante.

## 10. Progetti

![Progetti](images/17a-projekte.png)

Un progetto raccoglie le stampe che vanno insieme, per esempio tutti i pezzi di una lampada. Vedi filamento, tempo e
costi a colpo d’occhio e ottieni anche un prezzo di vendita.

**Nuovo progetto** ne crea uno. Le stampe le aggiungi con **Aggiungi stampe**, oppure scegli il progetto nella stampa
stessa.

![Progetto](images/17b-projekt.png)

**Parti acquistate** sono tutto ciò che non esce dalla stampante: striscia LED, viti, spedizione. Con **Aggiungi parte
acquistata** inserisci nome, quantità e prezzo unitario. Le foto della parte o dello scontrino le trascini sulla riga.
**Costi totali** somma stampe e parti acquistate.

**Il prezzo di vendita** nasce così:

1. costi di stampa: materiale, elettricità e macchina
2. più la tua **Manodopera** per la tariffa oraria
3. più la **Maggiorazione per stampe fallite**. Se nel progetto ci sono già stampe fallite, i loro costi sono compresi
   e la maggiorazione si riduce di conseguenza.
4. più il **Ricarico**, il tuo guadagno

Le parti acquistate si aggiungono senza la maggiorazione per stampe fallite. Il ricarico lo ricevono solo con la
spunta, che per esempio alla spedizione non metti. Tariffa oraria e valori predefiniti sono in [Impostazioni ›
Costi](#costi). Il ricarico lo puoi cambiare per ogni progetto.

**E adesso?** **Preventivo** e **Fattura** creano una bozza con questo prezzo, **Salva come articolo …** ne fa un
[articolo](#articoli). **Stampa …** produce una panoramica in A4, **CSV** esporta le stampe.

**Finito?** **Concludi** mette da parte il progetto, **Riapri** lo riporta indietro. **Elimina progetto** rimuove solo
il progetto e le sue foto. Le stampe restano.

## 11. Modelli

![Modelli](images/17-modelle.png)

Il tuo catalogo: tutti i modelli di stampa del tuo disco in un unico posto, con immagine. Per i file già elaborati
dallo slicer vedi subito quanto dura la stampa e se il filamento basta. Ci sono anche i modelli che hai già stampato.

**Aggiungere modelli:** trascina cartelle o file nella finestra o fai clic su **Aggiungi …**. FilMaNH legge 3MF, STL,
STEP e OBJ. **I file restano dove sono.** FilMaNH lì non sposta e non elimina nulla da solo.

- **Usa le sottocartelle come raccolte** fa di ogni sottocartella una raccolta.
- **Aggiungi automaticamente i nuovi file della cartella** controlla all’avvio e ogni dieci minuti. Per farlo subito,
  in basso in **Cartelle** usa **Analizza ora** nel menu **…**. **Togli dal catalogo** rimuove lì solo la voce, la
  cartella resta.
- I file che si trovano solo in iCloud o OneDrive sono nel catalogo, ma non vengono scaricati. La loro immagine
  compare appena sono sul computer.

**Trovare:** i filtri come **Preferiti**, **Da stampare**, **Mai stampato** e **Filamento sufficiente** sono in alto,
sopra ci sono le tue **Raccolte**. Con un clic destro su un modello lo segni, lo metti in una raccolta, lo pianifichi
o lo nascondi. **Seleziona più modelli** lo fa per tanti in una volta.

![Modello](images/18-modell.png)

**Aprire un modello:** a sinistra trovi immagine, tag, nota e provenienza, ad es. il link alla pagina da cui viene. A
destra ci sono le tue stampe di questo modello, con costi e durata.

- **Stampa** mostra ogni file già elaborato dallo slicer. **Pianifica …** lo mette nel [piano di
  stampa](#8-piano-di-stampa), **Apri nello slicer** lo apre. Senza slicing un file non ha ancora né tempo di stampa
  né costi.
- **File** accoglie altri file, ad es. il progetto dello slicer. Di quelli allegati FilMaNH conserva una copia. I file
  che hai aperto di recente nello slicer te li propone con **Allega**.
- Nel menu **…**, **Unisci con un altro modello** riunisce due versioni. **Separa** stacca una stampa che non c’entra.

Sulla stazione e nelle app per telefono vedi il catalogo, segni i modelli e li pianifichi. Per aggiungerli e ordinarli
serve il computer.

### Riparare modelli difettosi

![Riparare un modello](images/18b-reparieren.png)

Alcuni modelli scaricati da internet hanno fori o altri difetti. FilMaNH controlla i file STL e 3MF e mostra nel
catalogo che cosa darebbe problemi nello slicing, ad es. **3 fori**. Il filtro **Difettosi** li elenca tutti.
**Piccoli errori, stampabile** lo puoi ignorare.

1. Apri il modello e fai clic su **Ripara …** accanto al file.
2. Confronta prima e dopo. Trascina per ruotare entrambe le viste, la rotellina del mouse ingrandisce.
3. **Salva** mette un nuovo file accanto all’originale, ad es. «Rubber duck riparato.stl». L’originale resta com’è.

Se manca molto, ad es. il retro di una scansione 3D, FilMaNH stima la superficie e la mostra in arancione. In quel
caso guarda bene il risultato.

Nei progetti 3MF restano piatti, pittura e impostazioni. Solo i progetti di PrusaSlicer diventano un STL. La
riparazione avviene sul tuo computer, non viene caricato nulla.

### Modelli doppi

![Modelli doppi](images/18c-doppelte.png)

Se lo stesso modello è più volte sul disco, nel catalogo appare il filtro **Doppi**. Un clic mostra che cosa è
presente più volte:

- **Stesso file**: il contenuto è esattamente uguale. **Sposta nel cestino …** toglie il file di troppo dopo una
  conferma. Prima FilMaNH confronta ancora una volta i due file, e uno resta sempre.
- **Stessa forma**: lo stesso modello è due volte nel catalogo, ad es. come STL e come 3MF. **Unisci …** ne fa una
  sola voce, i due file restano. **Tieni separati** nasconde l’avviso.

## 12. Statistiche

![Statistiche](images/19-auswertung.png)

Dove va il filamento, e quanto costa? In alto scegli stampante e periodo. Se in **Costi al mese** fai clic su un mese,
tutta la pagina mostra solo quello. **Indietro** ti riporta al periodo di prima.

- **Indicatori** fa il confronto con il periodo precedente. **Scarto** sono le stampe annullate dopo il primo strato o
  che hai segnato come scarto. **Scarto di spurgo** è il filamento perso nei cambi colore, torre di spurgo compresa.
- **Dove vanno i soldi** divide i costi: materiale, scarto di spurgo, elettricità e macchina.
- **Per materiale**, **Per stampante**, i **Modelli** più costosi e **Scarto di spurgo per modello** mostrano dove
  conviene risparmiare.

![Colori e tempi di stampa](images/19b-auswertung-zeiten.png)

- **Colori:** quelli che stampi di più. Più grammi, più larga è la fascia.
- **Quando si stampa:** ore di stampa per giorno della settimana e ora, più l’**Utilizzo** di ogni stampante.
- **Motivi dell’annullamento:** i messaggi più frequenti delle stampe annullate.

![Umidità e stima](images/19c-auswertung-feuchte.png)

- **Umidità e stampe fallite:** con il filamento umido vanno male più stampe? La risposta arriva dopo 20 stampe con un
  valore misurato dall’AMS. Si può disattivare in Impostazioni › Rilevamento.
- **Stima e realtà:** di quanto lo slicer sbaglia su tempo e peso.
- **Magazzino:** quanto valgono le tue scorte, quali bobine nessuno tocca da più di 6 mesi e quali sono aperte da più
  di 60 giorni senza essere state asciugate. Vale sempre per oggi, qualunque periodo tu abbia scelto.

Le stampe precedenti riprese dalla scheda SD qui non contano.

## 13. Acquisti

![Acquisti](images/20-einkauf.png)

Per non restare senza filamento a metà progetto, imposta per un filamento una **Scorta minima** in bobine, qui oppure
in Bobina › Modifica.

- **Da riordinare:** i filamenti sotto la loro scorta minima, con negozio e ultimo prezzo. Le bobine quasi vuote non
  contano come scorta. **Acquistato** crea subito la nuova bobina, **Copia lista** copia la lista da portare con te.
- **In esaurimento** mostra i filamenti che, con il tuo consumo degli ultimi 90 giorni, durano meno di 4 settimane,
  anche senza scorta minima.
- **Quasi vuote, senza scorta minima:** qui la inserisci subito.

## 14. Vendite

Se vendi le tue stampe, qui scrivi preventivi e fatture, tieni d’occhio i pagamenti e prepari le imposte. Tutto è
pensato per aziende in Germania e Austria. Ogni fattura è anche una fattura elettronica (ZUGFeRD, profilo EN 16931):
un PDF da leggere, con dentro i dati per i programmi di contabilità.

FilMaNH crea i documenti e prepara i numeri. Contabilità e dichiarazione dei redditi restano compito tuo o del tuo
commercialista.

### La prima fattura

1. **Inserire l’azienda:** Impostazioni › **Azienda**. Con il nome compare **Vendite** nella barra laterale.
2. **Controllare il numero:** se finora hai usato un altro programma, inserisci in **Numeri** il prossimo numero
   libero.
3. **Creare la fattura:** in **Fatture** fai clic su **+**. Scrivi il nome del cliente, poi che cosa vendi, quantità e
   prezzo. A destra vedi il PDF finito.
4. **Emettere:** da ora la fattura ha il suo numero e non si può più modificare.
5. **Inviare:** con **E-mail** o come **PDF**. Quando i soldi sono arrivati, fai clic su **Pagato …**.

Per le commesse più grandi conviene un [ordine](#ordini). Tiene insieme tutto, dal preventivo alle stampe, dalla bolla
di consegna al pagamento. Se vendi sempre le stesse cose, crea degli [articoli](#articoli).

Vedere le fatture, registrare i pagamenti e spuntare i promemoria si può anche su [iPhone](iphone.md), su
[Android](android.md) e sulla [stazione](station.md).

### Azienda

![Azienda](images/32-einst-firma.png)

Impostazioni › **Azienda** contiene tutto ciò che compare sui tuoi documenti. A destra vedi una fattura di esempio con
questi dati.

- **Indirizzo e contatti:** nome, titolare o amministratore, indirizzo, registro delle imprese.
- **Imposte:** **Franchigia IVA** o **Con IVA**, più codice fiscale e partita IVA. Che cos’altro impostare con IVA è
  spiegato in [Imposte](#imposte).
- **Banca e PayPal:** l’IBAN compare su ogni fattura, accanto a un GiroCode che le app bancarie leggono. In **Altri
  conti** inserisci ad es. un conto deposito.
- **Intestazione:** logo (PNG, JPG o SVG) e colore. Per una grafica più ricca c’è la [carta
  intestata](#carta-intestata).
- **Numeri:** il prossimo numero per ogni tipo di documento. **Modifica …** stabilisce il formato, ad es.
  RE-2026-0001, e se il conteggio riparte ogni anno, ogni mese o mai. FilMaNH annota ogni modifica: è la tua prova se
  nei numeri c’è un salto.
- **Valori predefiniti:** lingua, termine di pagamento, sconto cassa, validità dei preventivi, termine e spese di
  sollecito per i nuovi documenti.
- **Prezzi IVA inclusa per i privati:** i nuovi documenti per clienti privati iniziano con prezzi IVA inclusa.
- **Avviso di mora per privati** (solo Germania): con questa frase sulla fattura anche i clienti privati sono in mora
  30 giorni dopo la scadenza, senza sollecito (§ 286 comma 3 BGB).

### E-mail

FilMaNH può inviare direttamente documenti e solleciti. Per questo inserisci la tua casella in **Impostazioni ›
E-mail**. Senza casella si apre la tua app di posta.

Di solito bastano indirizzo e-mail e password, il **Server di posta** lo trova FilMaNH da solo. Poi mandati una prova
con **Invia e-mail di prova**.

- Alcuni provider richiedono una password separata per le app di posta (password per le app), come Gmail, iCloud e
  Yahoo.
- Gli indirizzi Outlook.com e Hotmail non funzionano. Lì Microsoft non accetta più la password.
- **Mittente per scopo:** fatture, solleciti, preventivi e contatti possono avere mittenti propri. Se il campo è
  vuoto, vale la casella in alto.
- **Conserva una copia in «Inviati»** salva ogni e-mail anche nella tua casella. FilMaNH non scarica mai la posta.

Prima dell’invio vedi sempre l’e-mail finita e puoi cambiare tutto. Parte solo con **Invia**. La password è nel
portachiavi del computer. Se il dispositivo principale è una stazione, è lei a inviare le e-mail e conserva la
password cifrata.

### Clienti

![Clienti](images/34-kunden.png)

**+** crea un cliente, un doppio clic lo modifica. In alto filtri per aziende, privati, archivio e tag. Il campo di
ricerca trova qualsiasi dato, anche referenti e partita IVA.

![Modifica cliente](images/41-kunde-bearbeiten.png)

- **Cliente:** azienda o privato, indirizzo e contatti. Gli enti pubblici in Germania hanno bisogno della
  **Leitweg-ID**. Il numero cliente lo assegna FilMaNH, se non lo inserisci tu.
- **Referente** (per le aziende): il **Referente principale** compare nei nuovi documenti e nel saluto.
- **Indirizzi di consegna:** quello con **Predefinito per nuovi documenti** finisce da solo sul documento.
- **Condizioni:** ciò che hai concordato con questo cliente, ad es. termine di pagamento, sconto cassa, sconto, netto
  o lordo. I nuovi documenti le riprendono.
- **Nota:** solo per te.

Alcune condizioni meritano una spiegazione:

- **Metodo di pagamento addebito diretto** inserisce il mandato SEPA del cliente nelle nuove fatture, senza sconto
  cassa, vedi [Addebiti diretti](#addebiti-diretti).
- **Invio** ricorda se il cliente vuole posta, e-mail o **E-mail con XRechnung**, e mette in evidenza il pulsante
  giusto nel documento.
- **E-mail per fatture** e **Copia a** valgono per fatture, note di credito, solleciti ed estratti conto. Tutto il
  resto va al referente.
- **Saluto nella lettera:** lo compone FilMaNH, ad es. «Gentile Dr. Muster,». Scrivi qualcosa solo se deve essere
  diverso.
- **Blocco solleciti** esclude il cliente dai solleciti, se vuoi fino a una certa data.

**Verificare la partita IVA:** **Verifica** chiede al servizio VIES dell’UE se il numero è valido. Succede solo con un
tuo clic, e all’UE arrivano quel numero e il tuo. Se hai una partita IVA ricevi un **Numero di conferma** come prova.

**Importare clienti:** nel menu **…** in alto, **Importa …** legge un file CSV (ad es. da Lexware Office, sevdesk o
Excel) o una vCard. Nell’**Anteprima** vedi che cosa arriva. I clienti già presenti restano fuori, a meno che tu non
li spunti. Da lì puoi anche esportare.

**Inserito due volte?** **Unisci …** nel menu **…** del cliente sposta documenti, ordini e tutto il resto su quello
giusto ed elimina il doppione. Altrimenti i clienti con documenti si possono solo archiviare.

### Scheda cliente

![Scheda cliente](images/39-kundenakte.png)

Fai clic su un cliente e a destra vedi la sua storia: fatturato, importi aperti, quanto è veloce a pagare, e poi
referenti, ordini, documenti e pagamenti. Un clic apre ogni voce. Il **Registro modifiche** annota quando è cambiato
quale dato.

**Attività:** annota chiamate, e-mail e incontri con **+**. Un **Promemoria** ti avvisa in un giorno preciso. Quando
scade, compare anche nella panoramica in **Da fare**.

**Conti noti:** FilMaNH ricorda da quale IBAN paga un cliente e da lì lo riconosce nel prossimo estratto conto.
**Dimentica** ne rimuove uno.

**Estratto conto …** (menu **…**) riunisce per il cliente le sue fatture sulla tua carta intestata. **Partite aperte**
mostra che cosa resta da pagare, **Periodo** tutti i movimenti con il saldo. Lo salvi come PDF o lo mandi per e-mail.
I documenti in valuta estera non sono compresi.

**Protezione dei dati:** anche questa è nel menu **…**.

- **Esporta dati personali …** (art. 15 GDPR): tutti i dati e i documenti del cliente in un file ZIP, con un testo che
  contiene le informazioni obbligatorie.
- **Blocca (protezione dati) …:** se un cliente vuole essere eliminato, ma devi ancora conservare i suoi documenti,
  questo cancella subito tutto ciò che non compare sui documenti. Il resto rimane bloccato nell’archivio fino alla
  fine del termine. **Rimuovi blocco** lo libera di nuovo, ma ciò che è stato cancellato non torna.
- **Anonimizza …:** solo quando tutti i termini di conservazione sono scaduti. Allora documenti, pagamenti e registro
  spariscono per sempre, resta solo il numero cliente. I termini sono in [Archivio](#archivio).
- **Elimina …:** solo per clienti senza documenti emessi.

### Articoli

![Articoli](images/42-artikel.png)

Ciò che vendi più spesso lo crei come articolo con **+**: nome, prezzo, unità, fatto. Quando poi in un documento
scrivi il suo nome, il suo codice o l’EAN, FilMaNH compila tutto.

- **Prezzi a scaglioni:** da una certa quantità vale un altro prezzo. Nel documento segue la quantità, finché non lo
  cambi tu.
- **Costo per unità:** da qui FilMaNH calcola il **Margine**. Se il prezzo è inferiore ai costi, compare **sotto
  costo**. **Controllo prezzo** significa che non raggiungi il ricarico di Impostazioni › Costi.
- **EAN, codice doganale, paese d’origine:** per la fattura elettronica e la dogana.

**Da un progetto:** **Salva come articolo …** nel progetto riprende prezzo di vendita e costo di produzione al pezzo.
Poi i costi seguono da soli il progetto, ad es. quando si aggiungono stampe. Aspetta che tutte le stampe siano
addebitate e che tutte le bobine abbiano un prezzo. Altrimenti mancano dei costi e il prezzo risulta troppo basso.

**Da un elenco:** **Importa …** nel menu **…** in alto legge un file CSV. È obbligatoria solo la colonna **Nome**. I
prezzi a scaglioni si scrivono come «quantità: prezzo», più scaglioni separati da «|», ad es. «10: 11,50 | 50: 10».
Ciò che non si riesce a leggere lo mostra l’**Anteprima**. Gli articoli già presenti restano fuori, a meno che tu non
li spunti.

Gli articoli che compaiono in un documento non si possono eliminare, solo archiviare. Da quel momento FilMaNH non li
propone più.

#### Scorta e posto a magazzino

![Articolo con scorta](images/63-artikel-bestand.png)

Stampi in anticipo? Apri l’articolo e fai clic su **Gestisci la scorta …**. Così FilMaNH sa quanti pezzi sono pronti e
dove si trovano. Per i servizi lasci semplicemente perdere.

- **Preleva …** e **Metti a magazzino …** cambiano la scorta, **Conta …** la imposta sulla quantità contata. Hai
  sbagliato? Nella **Cronologia**, **Annulla** toglie un movimento.
- **Posto a magazzino** e **Scorta minima** si cambiano con un clic.

**Molto lo registra FilMaNH da solo:**

- Una stampa finita va a magazzino, se il suo file di stampa è collegato all’articolo. Le stampe annullate e gli
  scarti non contano. Lo disattivi con **Metti a magazzino le stampe finite**.
- Una bolla di consegna emessa preleva gli articoli, una fattura solo ciò che nessuna bolla ha già prelevato. Uno
  storno li rimette a magazzino.
- Se la scorta non basta, puoi emettere lo stesso il documento. La scorta va allora in negativo.

**Ristampare:** con **Collega file di stampa …** dici a FilMaNH quale file appartiene all’articolo e quanti pezzi
escono da una stampa. Se la scorta scende sotto il minimo, l’articolo compare in **Ristampare**. **Pianifica …** mette
nel [piano di stampa](#8-piano-di-stampa) tante stampe quante ne servono.

**Etichetta …** stampa nome e codice, a scelta con prezzo, posto a magazzino, codice QR e codice a barre. Chi
scansiona il codice sul computer, sulla stazione o con il telefono arriva all’articolo. Stampanti e layout sono gli
stessi delle [bobine](#etichette).

![Etichetta per un articolo](images/64-artikel-etikett.png)

### Ordini

![Ordini](images/43-auftraege.png)

Un ordine tiene insieme tutto ciò che fa parte di una commessa: preventivo, stampe, bolla di consegna, fattura, ore di
lavoro e file. Vedi in ogni momento che cosa è pronto, che cosa manca da consegnare e che cosa da fatturare.

**+** crea un ordine, bastano titolo, cliente e data di consegna. Una **Priorità** mette in evidenza quelli urgenti.
Se hai già emesso un preventivo, **Crea ordine** nel suo menu **…** lo trasforma in un ordine. Le voci opzionali e
alternative non vengono riprese.

L’elenco è ordinato per data di consegna, le date superate sono in rosso. In alto ci sono quattro numeri:

- **Portafoglio ordini:** quanto puoi ancora fatturare per gli ordini confermati
- **In prospettiva:** il valore delle tue richieste e dei tuoi preventivi
- **Crediti aperti:** quanto ti devono ancora i clienti
- **Scadenza superata:** ciò che è urgente

Un ordine si può eliminare solo finché non è emesso nessun documento. Altrimenti lo segni come annullato o perso con
un clic destro.

#### Nell’ordine

![Ordine](images/44-auftrag.png)

Ogni modifica viene salvata subito. In **Voci** c’è ciò che il cliente ha ordinato. Per ogni voce due barre mostrano
quanto è consegnato e quanto è fatturato. Se per un articolo gestisci la [scorta](#scorta-e-posto-a-magazzino), vedi
anche quanti pezzi sono a magazzino e quanti ne mancano. **Pianifica …** ristampa quelli che mancano.

**Lo stato si aggiorna da solo.** Non devi occupartene, segue documenti, stampe e tempi:

| Stato | Che cosa è successo |
|---|---|
| **Richiesta** | nessun documento ancora emesso |
| **Preventivato** | è stato emesso un preventivo |
| **Ordinato** | preventivo accettato, conferma d’ordine o prima fattura emessa |
| **In lavorazione** | c’è una stampa, un tempo registrato o una parte consegnata o fatturata |
| **Completa** | tutti i progetti dell’ordine sono conclusi |
| **Consegnato** | tutte le voci sono consegnate |
| **Fatturato** | tutte le voci sono fatturate |
| **Pagato** | tutto è fatturato e nessuna fattura è più aperta |
| **Perso** | tutti i preventivi sono rifiutati |

Un clic sullo stato lo imposta a mano, anche su **Annullato**. Un punto accanto lo segnala. **Stato dai documenti** lo
fa di nuovo aggiornare da solo.

Senza voci, il **Valore dell’ordine** prende la conferma d’ordine o il preventivo più recente non rifiutato.

#### Documenti dall’ordine

**Documento** crea la prossima bozza e la riempie con ciò che è ancora aperto:

- **Preventivo** e **Conferma d’ordine:** tutte le voci
- **Bolla di consegna:** ciò che non è ancora consegnato
- **Fattura per il residuo** e **Fattura proforma:** ciò che non è ancora fatturato
- **Fattura d’acconto …:** una quota (proposta: 30 %) o un importo fisso
- **Fattura parziale …:** le voci che spunti
- **Fattura a saldo:** il resto, con gli acconti già detratti. Dopo un acconto, anche **Fattura per il residuo** ne
  crea una.

Cliente, numero d’ordine, indirizzo di consegna e progetto vengono ripresi. Se hai già scritto documenti senza ordine,
**Assegna documenti …** nel menu **…** li aggiunge. Contano nei totali, ma non cambiano l’avanzamento delle voci.
**Registra fattura passiva** assegna una spesa all’ordine.

#### Produzione e tempi

**Produzione** mostra i [progetti](#10-progetti) dell’ordine e a che punto sono le loro stampe. **Crea progetto** ne
inizia uno nuovo, **Assegna progetto …** ne prende uno esistente. Quando i primi pezzi sono pronti, compare **Consegna
parziale possibile**.

**Tempi:** scrivi l’attività e fai clic su **Avvia**. Il cronometro continua anche se chiudi FilMaNH. **Ferma**
arrotonda al minuto intero per eccesso. Te ne sei dimenticato? **Registra tempo** lo aggiunge dopo.

**Fatturare** trasforma tutti i tempi fatturabili ancora aperti in una fattura in bozza, con una voce per attività. Se
elimini la bozza, i tempi tornano aperti.

#### Finitura

![Finitura](images/44b-nacharbeit.png)

Dopo la stampa spesso c’è altro da fare: togliere i supporti, carteggiare, controllare, imballare. **Finitura …**
sotto le voci stabilisce che cosa c’è da fare per ogni voce. **Ricorda nell’articolo per gli ordini futuri** riprende
i passaggi da solo nel prossimo ordine.

Un clic su un passaggio lo spunta per tutti i pezzi, un altro clic lo annulla. Con il clic destro inserisci solo una
parte, ad es. 12 di 25. L’ordine diventa **Completa** solo quando tutti i passaggi sono fatti. Puoi spuntarli anche
sulla Station e con il telefono.

#### Date nel calendario

**Aggiungi al calendario** porta una data nel calendario del tuo computer. L’icona del calendario è accanto alla data
di consegna di un ordine e su ogni promemoria aperto nella scheda del cliente. Per le fatture aperte, **Aggiungi al
calendario** è nel menu **…** e segna il giorno della scadenza.

Il tuo calendario mostra la voce e tu la confermi. Se la data cambia in seguito, fai di nuovo clic ed elimina la voce
vecchia, se c’è ancora. Quando la data è passata, il pulsante scompare. Con il telefono funziona allo stesso modo.

#### Consuntivo

![Consuntivo](images/45-nachkalkulation.png)

L’ordine ha reso? **Consuntivo** mette a confronto **Previsto** ed **Effettivo**:

- **Margine di contribuzione I:** ricavo meno materiale, elettricità, macchina, parti acquistate e fatture passive
- **Margine di contribuzione II:** tolto anche il tuo lavoro, con la **Tariffa oraria del tuo lavoro** delle
  impostazioni
- **Margine:** ciò che resta del ricavo

**Costi oltre il previsto** compare quando si supera il previsto di oltre il 10 %. Se leggi **Incompleto**, non tutte le stampe
sono addebitate o una bobina non ha un prezzo. I costi previsti ci sono solo se ogni voce è un articolo con costi.

#### File e cronologia

**File** accoglie disegni, modelli 3D, foto o l’ordine del cliente, fino a 25 MB per file. Sono compresi in ogni
backup. La **Cronologia** annota che cosa è successo e quando, e non si può modificare.

#### Fattura riepilogativa

Più bolle di consegna, una sola fattura: in **Preventivi** fai clic destro su una bolla di consegna emessa e scegli
**Fattura riepilogativa …**. Spunta le bolle da includere, anche di altri ordini dello stesso cliente. **Crea
fattura** ne fa una bozza, suddivisa per bolle di consegna. Queste riportano poi **fatturato**. Se elimini o annulli
la fattura, tornano aperte.

#### Tracciabilità dei materiali

Il tuo cliente vuole una prova di che cosa è stato usato per stampare? Per le bolle di consegna di un ordine o di un
progetto FilMaNH elenca, stampa per stampa, parte, data, stampante, materiale, colore, bobina e **Lotto**. Nella bozza
**Allega** la aggiunge alla bolla di consegna, **Salva …** la salva come PDF. Se la bolla è già emessa, la trovi nel
menu **…**. Il lotto viene dai dati della tua bobina.

### Preventivi e fatture

![Fatture](images/35-rechnungen.png)

**Preventivi** contiene tutto ciò che viene prima della fattura: preventivi, conferme d’ordine, bolle di consegna e
fatture proforma. **Fatture** contiene fatture, note di credito e serie. **+** crea un documento, un clic destro
mostra che cosa puoi farne. **Da sollecitare** mostra le fatture in ritardo per cui è passato anche l’ultimo termine
di sollecito.

#### Bozza

![Nuova fattura](images/36-rechnung.png)

Un nuovo documento è una **Bozza**. Viene salvato mentre scrivi, a destra vedi il PDF. Puoi modificarlo o eliminarlo
quando vuoi.

- **Cliente:** scrivi nome, numero o città. Uno nuovo lo crei subito lì. **Senza anagrafica cliente** scrive
  l’indirizzo solo in questo documento. Con il cliente arrivano anche le sue condizioni.
- **Data:** le fatture portano sempre il giorno in cui le emetti. **Data della prestazione** è un giorno o un periodo.
- **Pagamento:** **Non ancora pagata** con termine di pagamento e, se vuoi, sconto cassa. Se il cliente ha già pagato,
  scegli come, e la fattura conferma l’incasso.
- **Imposte:** FilMaNH sceglie il caso fiscale in base a paese e partita IVA e scrive sul documento la dicitura
  adatta, ad es. per cessioni nell’UE, inversione contabile o esportazione. La merce verso paesi fuori dall’UE,
  Svizzera compresa, è un’esportazione. Per le sole prestazioni verso questi paesi, ad es. una progettazione, scegli
  **Prestazione fuori dall’UE, non soggetta a IVA**.
- **Prezzi:** **Netto** o **Lordo**. Se cambi, FilMaNH converte i prezzi.

**Pagato in contanti?** FilMaNH non è un registratore di cassa e non tiene un libro cassa. Gli incassi in contanti li
registri nella tua cassa. La fattura annota solo che il denaro è arrivato lì.

#### Voci

![Preventivo con titolo e voce opzionale](images/46-angebot-positionen.png)

Mentre scrivi, FilMaNH propone articoli e voci precedenti, che riprendi con ↓ e Invio. Invio nel prezzo dell’ultima
riga inizia la successiva.

Il menu **…** accanto a ogni voce offre altro:

- **Sconto, codice articolo …:** sconto solo per questa voce, più i dati per fattura elettronica e dogana. Uno
  **Sconto** sotto i totali vale per tutto il documento.
- **Titolo, testo, subtotale, interruzione di pagina:** suddividono i documenti più lunghi.
- **Voce opzionale** (in aggiunta, su richiesta) e **Voce alternativa** (al posto di un’altra): solo nel preventivo.
  Il cliente vede il prezzo, nel totale non contano. Se dal preventivo fai una fattura, FilMaNH chiede quali
  includere.
- **Salva come articolo …:** ricorda la voce per la prossima volta.

**Testi:** introduzione e chiusura vengono dai [modelli di testo](#modelli-di-testo) e si possono cambiare nel
documento.

#### Altri dettagli

**Aggiungi dati** sotto i testi aggiunge ciò che non serve in ogni documento:

- **Indirizzo di consegna**, se è diverso
- **Riferimenti:** numero d’ordine, progetto, contratto o bolla di consegna
- **Valuta estera:** valuta e cambio con la fonte. L’IVA compare allora sul documento anche in euro (§ 16 comma 6
  UStG). GiroCode, addebito diretto e fattura di piccolo importo esistono solo in euro.
- **Addebito diretto SEPA**, vedi [Addebiti diretti](#addebiti-diretti)
- **Spedizione e dogana:** modalità di spedizione, numero di tracciamento, peso, Incoterms, numero EORI
- **Allegati:** PDF, immagini, CSV, XLSX o ODS. Al massimo 20 file, 10 MB ciascuno, 20 MB in tutto. Finiscono dentro
  il PDF e nella fattura elettronica.

#### Acconto e fattura a saldo

Gli ordini più grandi li fatturi a tappe. Nella bozza scegli il **Tipo**, da un [ordine](#documenti-dallordine) queste
fatture nascono direttamente.

- **Fattura d’acconto:** soldi prima della prestazione.
- **Fattura parziale:** per una parte già pronta. Nella fattura a saldo non viene detratta.
- **Fattura a saldo:** **Detrarre acconto …** toglie gli acconti con numero, data e IVA. **Saldo da pagare** indica il
  resto.

#### Fattura proforma e bolla di consegna

**Fattura proforma:** per la dogana, non da pagare. Ha un numero proprio e non è una fattura elettronica. Inserisci
**Spedizione e dogana** e per ogni voce codice doganale e origine.

**Bolla di consegna:** voci e quantità senza prezzi. Se nella bozza hai inserito dei prezzi, li riprende poi la
fattura.

#### Emissione

**Prima dell’emissione** elenca ciò che manca ancora, ad es. la partita IVA per una cessione nell’UE.

**Emetti** mostra per controllo numero, destinatario, data e importo. Dopo, il documento è definitivo: non si può né
modificare né eliminare, e il PDF resta com’è. Se hai sbagliato, vedi [Annullare](#annullare).

**Le fatture di piccolo importo** fino a 250 € lordi (Austria 400 €) non hanno bisogno di un destinatario. Senza
destinatario non contengono la fattura elettronica. Vale solo in euro e solo con IVA o in franchigia IVA, non per
cessioni esenti verso l’estero, fatture a saldo, addebiti diretti e vendite a distanza.

#### Documenti emessi

- **PDF** salva il documento.
- **E-mail** apre l’e-mail già pronta con il PDF in allegato. Gli enti pubblici e i clienti con **E-mail con
  XRechnung** ricevono anche la XRechnung.
- **Pagato …** registra il [pagamento](#pagamenti-sulla-fattura), anche in più parti.
- **Sollecita …** compare appena una fattura è in ritardo, vedi [Solleciti](#solleciti).

Nel menu **…** da un documento ricavi il successivo: dal preventivo una conferma d’ordine o una fattura, dalla fattura
una bolla di consegna. Lì trovi anche **Copia come bozza**, **Salva XRechnung …** e, per i preventivi, **Accettato** e
**Rifiutato**. Se da un preventivo emetti una conferma d’ordine o una fattura, il preventivo risulta accettato da
solo.

La **Cronologia** mostra quando il documento è stato emesso, inviato, pagato o sollecitato. **Conservare fino al**
indica la fine del termine di legge, vedi [Archivio](#archivio).

### Annullare

I documenti emessi non vengono mai eliminati, i loro numeri restano senza lacune. Al loro posto c’è **Annulla** nel
menu **…**.

- **Fattura:** FilMaNH emette subito una nota di credito per l’intero importo. Se il cliente ha già pagato, vi compare
  come rimborso. Con **Rimborsato …** registri che hai restituito i soldi.
- **È sbagliata solo una parte?** **Crea nota di credito** nel menu **…** corregge singole voci.
- **Fattura d’acconto:** se una fattura a saldo l’ha già detratta, annulla prima quella.
- **Preventivo, conferma d’ordine, bolla di consegna e fattura proforma** passano poi ad **Annullato**. **Riapri**
  torna indietro.

### Fatture ricorrenti

![Serie](images/47-serien.png)

Per tutto ciò che torna regolarmente, ad es. un contratto di manutenzione. Il modo più veloce è partire da una fattura
che c’è già: nel menu **…** scegli **Crea come ricorrente …**. Per cominciare da zero, in **Fatture** usa **+** ›
**Nuova serie …**.

Stabilisci ogni quanto, da quando e fino a quando. A destra vedi le prossime date. Conta soprattutto questa scelta:

- **Controlla come bozza:** vedi ogni fattura prima che parta.
- **Emetti subito:** FilMaNH la emette da solo.

Scrivi \`{month}\`, \`{quarter}\`, \`{year}\` o \`{service_period}\` nell’oggetto o nelle voci e FilMaNH inserisce il periodo.
«Manutenzione {month}» diventa «Manutenzione dicembre 2026».

**Se FilMaNH era chiuso,** recupera le date perse. Indirizzo e mandato di addebito arrivano ogni volta aggiornati dai
dati del cliente. Se qualcosa non riesce, la fattura resta in bozza oppure la serie si ferma. In entrambi i casi lo
leggi nella panoramica.

Nella pagina della serie modifichi il modello e le impostazioni. **Crea ora** anticipa la prossima data, **Metti in
pausa** salta le date fino a **Riprendi**. Se elimini la serie, le sue fatture restano.

### Pagamenti

![Pagamenti](images/48-zahlungen.png)

Chi ha pagato? La risposta più veloce la dà il tuo estratto conto. Il numero accanto a **Pagamenti** nella barra
laterale indica le fatture in ritardo che potresti sollecitare.

#### Estratto conto

1. Scarica l’estratto dal tuo online banking o da PayPal. FilMaNH legge **camt.052, camt.053, camt.054** (XML o ZIP),
   **MT940** e **CSV** di qualsiasi banca.
2. Fai clic su **Importa estratto conto …**. Con i CSV FilMaNH ti mostra come interpreta le colonne. Puoi cambiarlo.
3. Per ogni movimento FilMaNH propone la fattura giusta. **Accetta … proposte sicure** abbina in una volta tutte
   quelle con il punto verde.

Se due estratti si sovrappongono, nulla entra comunque due volte. I movimenti solo prenotati FilMaNH li tralascia.

Da che cosa FilMaNH riconosce un pagamento: dal numero della fattura, dall’importo (anche con sconto cassa) e dal
conto del cliente. Riconosce anche pagamenti cumulativi, parziali, in eccesso e addebiti stornati.

**Nessuna proposta adatta?** **Altra …** o **Abbina …** apre il movimento. Lì cerchi tu la fattura e dici che cosa
succede con una differenza: **Il resto resta aperto**, **Resto come sconto** o **Resto come commissione**. Spese
private e costi del conto spariscono con **Nascondi**. **Annulla abbinamento** nel clic destro corregge un errore.

Se arriva uno **Storno addebito**, FilMaNH storna il pagamento e la fattura torna aperta.

#### Pagamenti sulla fattura

**Pagato …** sulla fattura registra un pagamento a mano. Se il cliente paga l’importo ridotto entro il termine dello
sconto cassa, la fattura risulta pagata.

Non tutto è un pagamento. **Salda senza pagamento …** nel menu **…** chiude una fattura senza che arrivino soldi:

- **Sconto cassa** e **Commissione bancaria** per piccole differenze
- **Abbuono**, se vieni incontro al cliente
- **Perdita su crediti**, se quei soldi non li avrai più

Per abbuono e perdita su crediti serve un motivo. Con imposizione per competenza, sconto cassa, abbuono e perdita
riducono l’IVA nel mese in cui li registri (§ 17 UStG).

**Ha pagato troppo?** Compare come **Credito del cliente** sulla fattura. Nel menu **…** registri che l’hai restituito
(**Rimborsa credito …**), oppure lo usi per un’altra fattura (**Compensa con un’altra fattura …**).

**Errore di battitura?** **×** accanto al pagamento lo rimuove.

#### Partite aperte

![Partite aperte](images/49-offene-posten.png)

Chi ti deve quanto, e da quando? **Partite aperte** lo mostra ordinato per cliente. Un clic su una fascia in alto, ad
es. **31–60 giorni**, filtra l’elenco. Con **Data di riferimento** vedi la situazione di un giorno passato, ad es. per
la chiusura dell’esercizio. **PDF** e **CSV** salvano l’elenco.

#### Addebiti diretti

Con l’addebito diretto SEPA incassi tu le fatture. Si configura una volta:

1. Inserisci in Impostazioni › **Azienda** il tuo **Identificativo creditore**. Lo ricevi dalla Bundesbank, in Austria
   dalla Nationalbank. **Preavviso dell’addebito** stabilisce quanti giorni dopo la fattura si incassa, di
   fabbrica 14.
2. Nel cliente, in **Condizioni**, imposta il metodo di pagamento su addebito diretto e nella sua scheda, in **Mandati
   SEPA**, inserisci con **+** il mandato che ti ha firmato. Per le aziende c’è l’**Addebito B2B**. Dopo 36 mesi senza
   addebiti un mandato scade.

Da quel momento le nuove fatture a questo cliente riportano da sole l’addebito diretto, senza sconto cassa. La fattura
annuncia già l’addebito, non serve una prenotifica separata.

Per incassare vai in Pagamenti › **Addebiti diretti**. **Crea file di addebito …** salva un file (pain.008) che
carichi nell’online banking. Se a una fattura manca qualcosa, il motivo è lì accanto. Se il giorno è troppo vicino,
FilMaNH prende il giorno lavorativo bancario successivo.

Con **Registra i pagamenti alla data di addebito** le fatture risultano pagate in quel giorno. Senza spunta, FilMaNH
aspetta l’estratto conto. Se la banca non ha accettato il file, usa **Scarta …**. I pagamenti già registrati restano:
rimuovili nella fattura con **×**, poi ripeti l’addebito.

### Solleciti

![Sollecita](images/37-mahnen.png)

Se una fattura è in ritardo, **Sollecita …** apre una lettera già pronta. Livello, nuovo termine e testo li propone
FilMaNH, dal cortese **Promemoria di pagamento** fino all’**Ultimo sollecito**. **Crea** archivia il sollecito in modo
definitivo, poi scegli **PDF** o **E-mail**.

Se il cliente ha altre fatture in ritardo, le spunti e tutto finisce in un’unica lettera.

**Quanto puoi chiedere** lo calcola FilMaNH secondo la legge. Sei tu a decidere se applicarlo:

| | Germania | Austria |
|---|---|---|
| **Interessi di mora** per le aziende | tasso di base + 9 punti (§ 288 BGB) | tasso di base + 9,2 punti (§ 456 UGB) |
| **Interessi di mora** per i privati | tasso di base + 5 punti | 4 % |
| La mora inizia | 30 giorni dopo la scadenza o dopo il primo sollecito | il giorno dopo la scadenza |
| **Risarcimento forfettario di 40,00 €** | solo per le aziende (§ 288 comma 5 BGB) | solo per le aziende (§ 458 UGB) |

- I clienti privati in Germania sono in mora solo dopo un sollecito, a meno che sulla fattura non ci sia l’**Avviso di
  mora per privati** (vedi [Azienda](#azienda)).
- **Spese di sollecito:** dal 2° sollecito FilMaNH propone il tuo valore predefinito. Il primo sollecito, che fa solo
  iniziare la mora, non può costare nulla. Le spese vengono conteggiate nel risarcimento forfettario.
- Il tasso di base è già in FilMaNH. Se ne manca uno nuovo, te lo dice la finestra, e arriva con il prossimo
  aggiornamento.

**Non sollecitare un cliente:** imposta nelle sue **Condizioni** un **Blocco solleciti**, se vuoi con una data di
fine.

#### Ciclo di solleciti

![Ciclo di solleciti](images/50-mahnlauf.png)

Sollecitare tutti in una volta: Pagamenti › **Ciclo di solleciti** elenca le fatture in ritardo per cliente. Sono
spuntate quelle il cui ultimo termine è passato.

1. Controlla le spunte. **Una lettera per cliente** riunisce più fatture.
2. **Crea … solleciti**.
3. **Salva tutto come PDF …** per stampare, oppure **E-mail** per ogni lettera.

Dopo un **Ultimo sollecito** non è più spuntato nulla. A quel punto serve il passo successivo.

#### Prospetto del credito

Se qualcuno non paga nonostante i solleciti, l’agenzia di recupero crediti, l’avvocato o il tribunale hanno bisogno di
un prospetto. In **Clienti** fai clic destro sul cliente e scegli **Prospetto del credito …**. FilMaNH somma credito
principale, interessi, spese di sollecito e risarcimento forfettario.

**Copia testo per il decreto ingiuntivo** mette i numeri negli appunti, già pronti per la domanda di ingiunzione
online.

### Spese

![Spese](images/51-ausgaben.png)

Qui finiscono le fatture che ricevi tu: filamento, ricambi, elettricità, software. FilMaNH ti avvisa prima che una
scada o che si perda uno sconto cassa.

#### Registrare una fattura passiva

![Fattura passiva](images/52-ausgabe.png)

Trascina la fattura nella finestra, come PDF, fattura elettronica o foto.

- **Le fatture elettroniche** (XRechnung, ZUGFeRD, Factur-X) le compila FilMaNH per intero, e controlla dati
  obbligatori, totali e IVA.
- **Con altri PDF e foto** i dati li scrivi tu. Il file è già allegato.

Se FilMaNH conosce il fornitore, usa i suoi valori predefiniti. Quelli nuovi li crea con **Registra**. Se qualcosa non
torna, lo leggi in alto, per esempio quando l’IVA non corrisponde all’aliquota o hai già quella fattura.

- **Categoria:** serve a suddividere il risultato per principio di cassa, ad es. **Materiali e merci** o **Software e
  abbonamenti**. I **Beni di modico valore** arrivano fino a 800 € netti (Austria 1.000 €), oltre sono **Beni
  strumentali**.
- **Caso fiscale:** con **In base al paese: …** sceglie FilMaNH. Le fatture dall’UE sono un acquisto intracomunitario
  e richiedono la partita IVA del fornitore, per tutti gli altri paesi usa il § 13b. Se arriva merce da fuori UE, ad
  es. filamento dalla Cina, scegli tu **Importazione (IVA all’importazione)**.
- **Importi:** ne basta uno, gli altri li calcola FilMaNH. **Altra aliquota o categoria** divide una fattura.
- **Ordine:** così la fattura conta nel suo [consuntivo](#consuntivo).

Il file originale resta salvato senza modifiche. Una fattura elettronica FilMaNH la mostra a destra in forma
leggibile. Se il fornitore ti ha accreditato qualcosa, spunta **Nota di credito del fornitore**. Registrata male?
**Annulla …** nel clic destro, finché non è pagato nulla.

#### Fornitori

**Fornitori** mostra da chi compri e quanto. In **Valori predefiniti** salvi ciò che è uguale in ogni fattura, ad es.
categoria, metodo di pagamento o sconto cassa. Si può eliminare solo un fornitore senza fatture, altrimenti
**Archivia**.

#### Paga

Pagare in una volta tutte le fatture aperte con bonifico: **Paga** spunta quelle che scadono nei prossimi 7 giorni o
il cui sconto scade entro allora. **Crea file di bonifico …** salva un bonifico cumulativo (pain.001) per l’online
banking. Prima ti serve solo il tuo IBAN nei dati aziendali.

Addebito diretto, carta e PayPal pagano da soli, e queste fatture sono elencate a parte. **Registra i pagamenti alla
data di esecuzione** funziona come per gli [addebiti diretti](#addebiti-diretti). **Scarta …** qui rimuove anche i
pagamenti registrati con il file che non sono ancora sull’estratto conto.

#### Risultato (principio di cassa)

**Risultato (principio di cassa)** mette a confronto entrate e spese di ogni mese, in base al giorno del pagamento.
**PDF** lo salva come provvisorio: mancano ammortamenti, prelievi privati, pagamenti all’ufficio delle imposte e spese
senza fattura. Non sostituisce una dichiarazione dei redditi.

### Fatturato

![Fatturato](images/38-umsatz.png)

**Fatturato** mostra come va il tuo anno: fatturato netto, denaro incassato, importi aperti e fatturato per cliente.
Chi è in franchigia IVA vede quanto è vicino alla soglia. Conta solo la tua valuta, e un avviso in alto indica i
documenti in altre valute. **CSV** salva ogni tabella.

#### Margine di contribuzione

![Margine di contribuzione](images/53-deckungsbeitrag.png)

Il fatturato non è il guadagno. **Margine di contribuzione** mostra che cosa resta dopo i costi, per cliente, articolo
o ordine. Per gli ordini contano i costi effettivi del [consuntivo](#consuntivo), altrimenti i costi dell’articolo.

Un **!** significa incompleto. Manca per esempio il prezzo di una bobina, o una stampa non è addebitata. Passaci sopra
con il mouse e leggi che cosa manca.

#### Indicatori

- **Situazione odierna:** ciò che è aperto, in ritardo o in scadenza. Un clic ti porta lì.
- **Tasso di accettazione:** quanti dei tuoi preventivi vengono accettati, per numero e per valore.
- **Tempi di pagamento:** quanto ci mettono i tuoi clienti e chi se la prende più comoda.
- **Migliori clienti e articoli:** i dieci con il fatturato più alto.

### Imposte

![Imposte](images/54-steuer.png)

FilMaNH calcola le tue dichiarazioni per l’ufficio delle imposte e ti ricorda le scadenze. **L’invio spetta a te:**
riporti i valori in Mein ELSTER o FinanzOnline, oppure carichi lì il file.

Prima imposta in Impostazioni › **Azienda** › **Imposte** ciò che vale per te. Lo trovi nel tuo avviso fiscale o lo sa
il tuo commercialista:

- **Criterio di imposizione:** **Per competenza** conta una fattura con la prestazione, **Per cassa** solo quando
  arrivano i soldi. Gli acconti contano sempre con il pagamento.
- **Dichiarazione IVA:** mensile, trimestrale o solo annuale.
- **Proroga permanente del termine** (solo Germania): ogni dichiarazione IVA un mese più tardi. Se dichiari ogni mese,
  inserisci anche l’**Acconto speciale**, che FilMaNH detrae a dicembre.
- **Elenco riepilogativo:** mensile o trimestrale, appena hai una partita IVA. In Austria segue la UVA.
- **Vendite a distanza nell’UE:** per le vendite a privati in altri paesi UE tramite il One-Stop-Shop (OSS). FilMaNH
  calcola allora con l’IVA del paese di destinazione.

#### Scadenze

**Scadenze** elenca tutte le dichiarazioni dell’anno con il loro stato. Dopo l’invio, nella dichiarazione fai clic su
**Segna come trasmessa …**. Se poi i numeri cambiano ancora, FilMaNH te lo segnala con **Modificata dopo la
trasmissione**. In quel caso invii una rettifica.

| Dichiarazione | Germania | Austria |
|---|---|---|
| Dichiarazione IVA (UVA) | il 10 del mese successivo, con proroga permanente un mese dopo | il 15 del secondo mese successivo |
| solo annuale | 31 luglio dell’anno successivo | |
| Elenco riepilogativo | il 25 del mese successivo | fine del mese successivo |
| OSS | fine del mese dopo il trimestre | idem |

Se una scadenza cade nel fine settimana o in un festivo nazionale (Austria: anche Venerdì santo e 24.12), vale il
giorno lavorativo successivo, tranne che per l’OSS. I festivi regionali non contano.

**FilMaNH ti avvisa delle soglie:**

| Soglia | Germania | Austria |
|---|---|---|
| Franchigia IVA | 25.000 € nell’anno precedente, 100.000 € nell’anno in corso | 55.000 €, nell’anno in corso 60.500 € |
| Imposizione per cassa | 800.000 € di fatturato nell’anno precedente | 110.000 € |
| Dichiarazione IVA mensile | oltre 9.000 € di IVA nell’anno precedente | oltre 100.000 € di fatturato |
| Dichiarazione IVA trimestrale | oltre 2.000 € di IVA nell’anno precedente | |
| Elenco riepilogativo mensile | cessioni nell’UE oltre 50.000 € nel trimestre | segue la UVA |
| Vendite a distanza | 10.000 € | 10.000 € |

Chi è in franchigia IVA vede, al posto delle dichiarazioni, il proprio fatturato e la soglia.

#### Dichiarazione IVA

![Dichiarazione IVA](images/55-voranmeldung.png)

La tabella segue il modulo, con gli stessi codici campo. Fai clic su un campo e vedi ogni documento che c’è dietro.
L’IVA a credito viene dalle tue [spese](#spese).

- **PDF** ed **Elenco documenti** (CSV) servono per riportare i dati e per l’archivio.
- **File per FinanzOnline** (Austria) salva la UVA (U30) come XML. Serve il codice fiscale di 9 cifre nei dati
  aziendali.

#### Elenco riepilogativo

**Elenchi** riporta cessioni e prestazioni ad aziende in altri paesi UE, per partita IVA e in euro interi. Se un
numero manca o non è verificato, lo leggi lì accanto, vedi [Clienti](#clienti). **File per ELSTER** (CSV) o **File per
FinanzOnline** (XML) si caricano nei rispettivi portali.

#### OSS

Qui vedi quanto sei vicino alla **Soglia** di 10.000 €, e sotto la dichiarazione del trimestre per paese. **CSV** la
salva per riportarla nel portale: in Germania presso il BZSt, in Austria in FinanzOnline.

### Archivio

![Archivio](images/56-archiv.png)

Imposte › **Archivio** è per il giorno in cui qualcuno chiede spiegazioni.

- **Esportazione per verifica fiscale:** in una verifica l’ufficio delle imposte vuole i tuoi dati in formato
  elettronico (§ 147 comma 6 AO). **Esporta …** li mette in uno ZIP che programmi di verifica come IDEA sanno leggere.
- **Documentazione delle procedure:** FilMaNH ti scrive una bozza su come da te nascono e vengono conservate le
  fatture. I punti tra parentesi quadre li completi tu.
- **Tutti i dati di vendita:** uno ZIP con tutto, se cambi programma o vuoi una tua copia.
- **Clienti con termini scaduti:** i loro dati vanno eliminati, se nulla lo impedisce (art. 17 GDPR). **Anonimizza …**
  porta al cliente.

**Per quanto tempo devi conservare,** contando dalla fine dell’anno:

| Documento | Germania | Austria |
|---|---|---|
| Fatture, note di credito, fatture passive, estratti conto | 8 anni | 7 anni |
| Preventivi, conferme d’ordine, fatture proforma, solleciti | 6 anni | 7 anni |
| Documentazione delle procedure | 10 anni | 7 anni |
| Bolle di consegna | fino alla fattura | 7 anni |

Il termine inizia con la fine dell’anno solare. Non finisce finché l’ufficio delle imposte può ancora modificare
l’imposta (termine di accertamento). In caso di dubbio chiedi al tuo commercialista. FilMaNH non elimina nulla da
solo.

### Per il commercialista

**Per il commercialista …** in alto in **Fatture** mette in uno ZIP tutto ciò che riguarda un periodo: i tuoi
documenti e solleciti in PDF, le fatture passive in originale e gli elenchi in CSV. Scegli il periodo, **Salva …**,
invia, fatto.

**Il tuo commercialista lavora con DATEV?** Spunta **Lotto di registrazioni DATEV** (solo Germania). È lui a dirti che
cosa inserire, FilMaNH lo ricorda:

- **Numero consulente**, **Numero mandante** e **Piano dei conti** (SKR 03 o SKR 04)
- **Debitori** e creditori: tutti su un conto collettivo o ognuno con il proprio conto, e allora K-1001 diventa ad es.
  11001
- **Conti** diversi, se richiesti. Se vuoti, valgono quelli del piano dei conti. Solo per i ricavi con IVA allo 0 %
  devi inserire tu il conto.

Pagamenti, sconti cassa e commissioni bancarie si aggiungono solo se spunti **Registrare anche pagamenti, sconti e
commissioni**. Altrimenti li registra il commercialista dagli estratti conto. Il lotto non è definitivo, lo rende tale
lo studio dopo il controllo. Se a un documento in valuta estera manca il cambio, il salvataggio si interrompe con un
avviso.

### Carta intestata

![Carta intestata](images/33-briefbogen.png)

Logo e colore non ti bastano? **Progetta carta intestata …** in Impostazioni › **Azienda** mostra la pagina come verrà
stampata. Ogni modifica vale per i nuovi documenti. Quelli emessi mantengono il loro aspetto.

- **Layout:** **Classico**, **Moderno**, **Compatto** o **Vuota** come punto di partenza.
- **Inserisci:** testo, immagine, linea, forma, piè di pagina o logo. Trascinali al loro posto, le maniglie cambiano
  le dimensioni, un doppio clic modifica il testo.
- **Inserisci campo** aggiunge un dato dell’azienda, ad es. l’IBAN. Se lo cambi lì, cambia anche qui.
- **Livelli** a sinistra: ciò che sta in alto è davanti. L’occhio nasconde, il lucchetto blocca.
- **Carattere:** sei sono inclusi. **Su questo computer** ne usa uno installato, **Carica carattere …** un file TTF o
  OTF.
- **Sfondo prestampato:** scegli il PDF della tua tipografia o un’immagine in A4. La pagina 2 vale per le pagine
  successive.

Campo indirizzo, blocco info e voci sono fissi secondo DIN 5008, così la busta con finestra va bene. Se un elemento è
nel campo indirizzo o copre il blocco info o il testo, ha il bordo rosso.

**Tasti:** gli elementi si agganciano mentre li trascini, tenendo premuto ⌘ (Windows: Ctrl) no. Le frecce spostano di
0,5 mm, con ⇧ di 5 mm. ⌘Z annulla, ⌘D duplica, ⌘+ e ⌘− fanno lo zoom.

### Modelli di testo

![Modelli di testo](images/40-textvorlagen.png)

FilMaNH ha già i testi per documenti, solleciti ed e-mail. Se vuoi i tuoi, apri Impostazioni › **Azienda** › **Modelli
di testo** › **Modifica …**.

1. A sinistra scegli lo scopo, ad es. **Fattura** o **Primo sollecito**, in alto la lingua.
2. **Crea modello personale** parte dal testo integrato.
3. Scrivi. A destra vedi l’anteprima con valori reali.
4. Spunta **Predefinito per nuovi documenti**, così vale da subito.

Se ne hai più di uno, nel documento e nel sollecito scegli quale usare accanto a **Testi**.

**Segnaposto:** all’emissione FilMaNH li sostituisce con i valori reali. Li inserisci con **{ }**, il menu mostra solo
quelli adatti. I più importanti:

| Ambito | Segnaposto |
|---|---|
| Cliente | \`{salutation}\`, \`{customer}\`, \`{customer_number}\`, \`{contact}\` |
| Documento | \`{number}\`, \`{date}\`, \`{due}\`, \`{valid_until}\`, \`{subject}\`, \`{order_ref}\`, \`{order_no}\`, \`{project}\`, \`{delivery_date}\` |
| Periodo | \`{service_period}\`, \`{month}\`, \`{quarter}\`, \`{year}\` |
| Importi | \`{amount}\`, \`{net}\`, \`{open}\`, \`{discount}\`, \`{discount_amount}\`, \`{discount_date}\` |
| Stampa | \`{material}\`, \`{weight}\`, \`{print_time}\` dal progetto del documento |
| Sollecito | \`{dunning_level}\`, \`{invoices}\`, \`{fee}\`, \`{interest}\`, \`{deadline}\`, \`{several}\` |
| Azienda | \`{company}\`, \`{sender}\` |

Sul documento il saluto compare già sopra il testo, \`{salutation}\` è pensato per le e-mail.

**Mostrare un testo solo a volte:** \`{if discount}…{else}…{/if}\` mostra la prima parte se c’è un valore, altrimenti la
seconda. Esempio: \`{if discount}Pagando entro il {discount_date} può detrarre il {discount}.{else}Pagabile entro il
{due} senza detrazioni.{/if}\`. \`{if not discount}\` inverte la condizione. Nei solleciti \`{if several}\` vale per le
lettere su più fatture.

## 15. Impostazioni

**Impostazioni** si trova nella barra laterale, sul Mac anche nel menu FilMaNH (⌘,).

### Generali

- **Aspetto:** chiaro, scuro o come il sistema.
- **Colori:** **Vivaci** o **Neutri**. Neutri toglie a simboli e schede il loro colore.
- **Lingua:** sette tra cui scegliere. Se non scegli, vale quella del sistema.
- **Resta attivo alla chiusura** e **Avvia all’accesso:** ti conviene lasciarli attivi entrambi, così a FilMaNH non
  sfugge nessuna stampa.

### Notifiche

![Notifiche](images/21b-einst-mitteilungen.png)

Per ogni evento scegli se avvisano **Computer** e **Telefono**. Attivi in partenza:

- **Completa**, su entrambi
- **Problema**, su entrambi: la stampante si è fermata, ha annullato o non è più raggiungibile durante la stampa. Se hai
  messo in pausa o annullato tu, non compare nulla. Solo le stampanti che non dicono chi ha premuto pausa (quasi tutte
  tranne Bambu Lab) avvisano comunque dopo un minuto.
- **Pausa in arrivo**, su entrambi: 5 minuti prima che la stampa si fermi per inserire qualcosa o cambiare colore.
- **La bobina non basta** e **Nuova bobina rilevata**, solo sul computer

Il resto lo attivi quando ti serve: **Primo strato completato**, **Metà stampa**, **Piatto raffreddato** (il pezzo si
può staccare), **Bobina quasi vuota**, **AMS troppo umido** (dal 50%), **Asciugatura completata** e **Manutenzione da
fare**.

Sotto trovi:

- **Notifiche su questo computer:** se è disattivato, qui non ne compare nessuna. Il telefono continua ad avvisare.
- **Anche con l’app del telefono chiusa:** Disattivato in partenza. Se lo attivi, le notifiche arrivano subito sul
  telefono con l’app libera ntfy. Installala, tocca **+** e inserisci l’argomento che FilMaNH ti mostra. Vengono
  inviati solo il nome della stampante e l’evento, per le bobine anche il numero e il filamento, mai il nome della
  stampa, tramite ntfy.sh. Chi conosce l’argomento può leggerli; **Nuovo argomento** lo esclude. Con **Server proprio**
  usi il tuo. Per gli iPhone gli serve \`upstream-base-url: "https://ntfy.sh"\`, altrimenti il messaggio arriva in
  ritardo.
- **Suoni:** per **Completa** ed **Errore**. Con **Scegli file …** ne usi uno tuo, fino a 15 secondi.

### Stampanti

![Impostazioni stampanti](images/22-einst-drucker.png)

**Aggiungere:** **Cerca nella rete** trova le nuove stampanti. Se una è in un’altra rete, scrivi la rete lì accanto o
inserisci direttamente il suo indirizzo IP. Lo stesso campo serve anche con un nuovo indirizzo o un nuovo codice di
accesso: il pulsante si chiama allora **Aggiorna**, e assegnazioni e cronologia restano.

**Ore di stampa finora:** inserisci il valore che vedi sul display della stampante. FilMaNH continua a contare da lì.

**Luce interna:** **Accendi all’avvio** e **Spegni dopo la stampa**, subito o dopo un tempo fino a 30 minuti. Se una
stampa si interrompe, la luce resta accesa, così vedi che cosa è successo. Entrambe funzionano solo finché FilMaNH è
aperto.

**Piano di stampa:** nelle **Ore di riposo** non inizia nessuna stampa pianificata, di fabbrica dalle 22 alle 7.
**Tempo per il cambio** è la pausa tra due stampe, di fabbrica 15 minuti.

### Costi

![Costi](images/23-einst-kosten.png)

Da questi dati FilMaNH calcola quanto costa una stampa:

- **Valuta e IVA:** già impostate in base al tuo paese. **Lordo** o **Netto** stabilisce come i prezzi vengono
  mostrati e inseriti.
- **Elettricità:** **Prezzo elettricità** per kWh e potenza della stampante. Se non ne indichi una, FilMaNH usa la
  media misurata da Bambu, ad es. 80 W per la A1 mini con PLA. Per le stampanti senza un valore misurato, come la
  Snapmaker U1, compare **Potenza mancante** finché non la inserisci.
- **Acquisto delle stampanti:** prezzo di acquisto diviso per la **Vita utile**. 799 € su 5.000 ore di stampa fanno
  0,16 € all’ora. L’importo conta sempre con il prezzo di acquisto attuale, anche per le stampe più vecchie. Senza
  **Includi nei costi** resta fuori.
- **Prezzo di vendita:** tariffa oraria, **Ricarico** e **Maggiorazione per stampe fallite** per il calcolo del
  prezzo. La tariffa oraria vale solo per il tuo lavoro, mai per il tempo di stampa.

### Azienda ed e-mail

Queste due pagine fanno parte delle vendite e sono spiegate lì: [Azienda](#azienda) ed [E-mail](#e-mail).

### Rilevamento

![Rilevamento](images/24-einst-erfassung.png)

- Da quando una bobina risulta **quasi vuota**
- se FilMaNH impara dalle pesate e crea da solo le bobine Bambu con RFID
- **Conserva i file di stampa:** file e immagine o solo l’immagine, e quanto spazio possono occupare al massimo
- **Scarica timelapse:** una volta dopo la stampa. Poi per vederlo non serve più la stampante.
- **Importa i file di stampa dallo slicer:** se stampi da Bambu Studio o OrcaSlicer su questo computer, FilMaNH prende
  il file direttamente da lì. Così il consumo viene addebitato anche se la stampante non lo fornisce.
- **Umidità nelle statistiche:** mostra lì **Umidità e stampe fallite**. La misurazione continua anche con
  l’interruttore spento.
- **Chiedi dopo la stampa: è venuto bene?** Attivo in partenza.

### Telefono

![Telefono](images/28-einst-iphone.png)

**Mostra codice QR** abbina un telefono: nell’app tocca **Abbina al computer** e scansiona. Puoi abbinarne quanti ne
vuoi. In **Dispositivi abbinati** ne rimuovi uno.

![Abbina telefono](images/29-iphone-koppeln.png)

La prima volta il sistema chiede se FilMaNH può accettare connessioni. Scegli **Consenti**, su Windows per le reti
private. Se su Windows non funziona lo stesso, ci pensa **Consenti** accanto a **Firewall di Windows**.

La connessione resta nella tua rete ed è cifrata. Che cosa sanno fare le app è descritto nei manuali per
[iPhone](iphone.md) e [Android](android.md).

### Stazione

![Stazione](images/30-einst-station.png)

La [FilMaNH Station](https://github.com/NikolausH76/FilMaNH-Station) è un display touch accanto
alle stampanti, se vuoi con bilancia e stampante di etichette. Si abbina così:

1. Attiva **Consenti stazione**.
2. Sulla stazione scegli questo computer.
3. Entrambi mostrano lo stesso codice a sei cifre. Se coincide, fai clic su **Consenti**.

![Abbina stazione](images/31-station-koppeln.png)

Se su Windows la stazione non trova il computer, anche qui aiuta **Consenti** accanto a **Firewall di Windows**. Che
cosa sa fare è descritto nel [manuale per la stazione](station.md).

### Stazione come dispositivo principale

La stazione può anche prendere il comando. Allora segue le stampe giorno e notte, e il tuo computer può restare
spento. FilMaNH sul computer lo usi come prima, e tutto ciò che modifichi finisce sulla stazione.

**Si fa così:**

1. **Cerca stazione**, poi **Associa** e consenti il codice sulla stazione. Se FilMaNH non la trova, inserisci il suo
   indirizzo IP. Lo trovi nel router.
2. **Trasferisci …** invia tutti i dati alla stazione, solo i video timelapse restano qui.
3. Quando la stazione ha confermato il passaggio, FilMaNH si riavvia. Fatto.

Una stazione nuova senza schermo si chiama nell’elenco **nuova, senza display**. **Configura** la associa senza
codice, vedi [Stazione senza display](station.md#senza-display).

Poi da qui imposti anche il suo Wi-Fi, la sua lingua e il suo fuso orario, la aggiorni o la riavvii.

**Buono a sapersi:**

- **Riassocia una volta i telefoni,** perché ora parlano con la stazione. FilMaNH mostra il codice QR come prima in
  Impostazioni › **Telefono**. Lo stesso vale dopo aver riportato indietro i dati.
- **Se la stazione è spenta,** dopo circa 15 secondi questo computer si collega da solo alle stampanti. Vedi la stampa
  in corso e l’immagine dal vivo. Gli addebiti riprendono solo quando la stazione torna.
- **Versioni diverse** vengono segnalate in alto nella finestra. Se la stazione è più recente, **Aggiorna** porta
  all’aggiornamento di FilMaNH. Se è più vecchia, la aggiorni in Impostazioni › **Stazione**.
- **Recupera …** fa di nuovo di questo computer il dispositivo principale, con tutti i dati della stazione. La
  stazione continua poi a lavorare con lui. **Recupera e dissocia …** la stacca del tutto.
- **Stazione guasta?** **Continua senza la stazione** usa l’ultimo stato, che questo computer copia ogni 30 secondi.
  Foto e timelapse delle stampe fatte dopo il trasferimento restano sulla stazione.

### Dati

![Dati](images/25-einst-daten.png)

**Backup:** FilMaNH ne fa uno al giorno e conserva gli ultimi 14. **Esegui backup ora** ne crea subito uno,
**Ripristina …** ne riporta uno.

I backup si trovano anch’essi nella cartella dati, quindi sullo stesso disco. Se il disco si guasta, li perdi con lui.
In **Seconda cartella** scegli perciò un altro disco, una chiavetta o una cartella cloud. Se in quel momento non è
raggiungibile, FilMaNH fa le copie più tardi.

**Che cosa contengono:** bobine, addebiti, stampe e impostazioni. Foto, file di stampa e timelapse sono troppo grandi.
Si trovano nella **Cartella dati**. Se passi a un nuovo computer, copia anche quella.

**Se qualcosa si rompe:** quando il database è danneggiato, FilMaNH lo ripara all’avvio o prende l’ultimo backup
leggibile. Ti dice sempre che cosa è successo. Se lo spazio sul disco sta per finire, ti avvisa in tempo.

**Esportazione** e **Importazione:** tutti i dati come file JSON. Un’importazione sostituisce quelli attuali, che
restano come backup. **Cronologia stampe** salva tutte le stampe con i costi in CSV.

**Fatture nei vecchi backup:** se in un vecchio backup mancano documenti che hai emesso dopo, FilMaNH ti avvisa prima
del ripristino. I loro numeri non li assegna una seconda volta.

**Con una stazione come dispositivo principale** i backup sono sulla sua scheda SD e su una chiavetta USB, se ne è
inserita una. Questo computer conserva in più una copia al giorno. **Ripristina …** e **Importazione** sostituiscono
allora i dati sulla stazione.

### Spoolman

Usi Spoolman? Allora i due programmi restano allineati. In Impostazioni › **Dati** inserisci l’indirizzo, **Verifica**
mostra che cosa passa in quale direzione, **Connetti** dà il via. La sincronizzazione avviene ogni minuto.

- **Le bobine nuove** compaiono dall’altra parte, con filamento e produttore.
- **Il consumo** va in entrambe le direzioni. Ciò che altre stampanti scalano in Spoolman compare in FilMaNH come **Da
  Spoolman**.
- **Posizione, lotto, nota e tag NFC** si sincronizzano. Se cambiano entrambe le parti insieme, vale FilMaNH.
- **Eliminare:** le bobine che elimini in FilMaNH spariscono da Spoolman solo se le ha create lì FilMaNH e se lì non
  ne è stato consumato nulla. Al contrario Spoolman non elimina nulla in FilMaNH.
- **Disconnetti** ferma la sincronizzazione. Se ti ricolleghi, tutto viene recuperato.

**Vuoi solo traslocare una volta?** **Importa da Spoolman** legge le bobine dal server o da un file di esportazione,
senza un collegamento permanente.

Le bobine con un diametro diverso da 1,75 mm restano sempre in Spoolman.

### Aggiornamenti e Informazioni su FilMaNH

![Informazioni su FilMaNH](images/26-einst-ueber.png)

FilMaNH cerca aggiornamenti ogni ora e li scarica in background. Vengono installati al prossimo avvio o subito con
**Installa la versione …**. Che cosa cambia lo leggi in **Novità in …**. Entrambe le cose si possono disattivare.
Prima dell’installazione FilMaNH verifica l’autenticità di ogni aggiornamento.

Il **catalogo dei filamenti** si tiene aggiornato da solo. **Aggiorna** carica subito il più recente.

**Diagnostica** › **Copia** ci aiuta quando qualcosa non funziona, vedi [Domande frequenti](#19-domande-frequenti).

**Consiglia** copia il link a FilMaNH. **Sostieni FilMaNH** porta a Ko-fi. FilMaNH resta gratuito. Chi vuole offre un
caffè.

### Aiuto

Questo manuale, con la ricerca e nella tua lingua. **F1** lo apre da ovunque. In **Tour** riavvii l’introduzione,
intera o da un certo capitolo.

## 16. In background

Se chiudi la finestra, FilMaNH resta attivo e segue le tue stampe. Lo riconosci dalla sua icona: sul Mac in alto a
destra nella barra dei menu, su Windows in basso a destra accanto all’orologio.

Durante una stampa l’icona diventa una bobina nel colore del filamento. Sul Mac l’avanzamento è lì accanto, su Windows
lo vedi passandoci sopra con il mouse. Se lavorano più stampanti, vedi più bobine.

**L’icona non si vede?** Windows 11 nasconde le nuove icone dietro la freccia **^**. Trascinala da lì sulla barra
delle applicazioni.

**Uscire del tutto:** **Esci** nel menu dell’icona, sul Mac anche ⌘Q.

## 17. Tastiera e scanner

![Comandi](images/27-befehle.png)

L’unica scorciatoia che vale la pena ricordare: **⌘K** (Mac) o **Ctrl+K** (Windows). Scrivi che cosa cerchi, una
bobina, un cliente, una stampa, oppure che cosa vuoi fare, ad es. **Nuovo ordine**.

| Mac | Windows | Che cosa succede |
|---|---|---|
| ⌘K | Ctrl+K | ricerca e comandi |
| F1 | F1 | aiuto |
| ⌘[ o ⌘← | Alt+← | indietro, funziona anche il tasto Indietro del mouse |
| ⌘] | Alt+→ | di nuovo avanti |
| ⌘F | Ctrl+F | cercare, negli elenchi delle vendite |
| ⌘N | Ctrl+N | creare, negli elenchi delle vendite |

**Trascinare invece di fare clic:** un file di stampa sulla finestra viene controllato. Le immagini su una stampa o un
progetto diventano foto. I file su un modello vengono allegati.

**Scanner di codici a barre:** se scansioni l’etichetta di una bobina o di un [articolo](#scorta-e-posto-a-magazzino),
questi si aprono. L’EAN di una bobina nuova apre **Nuova bobina**.

## 18. Dati e privacy

In breve: tutto resta da te. Nessun account, nessun cloud.

- **Tutti i dati sono sul tuo computer,** anche file di stampa, foto e timelapse. La cartella la apri in Impostazioni
  › **Dati** › **Cartella dati**.
- **Codici di accesso e password** di e-mail e telecamere sono nel portachiavi del sistema.
- **L’immagine della telecamera** arriva direttamente dalla stampante o dalla tua telecamera, solo mentre la guardi, e
  non viene salvata.
- **Sulla stampante** FilMaNH si limita a leggere. Accende e spegne la luce interna, su alcune stampanti la
  videocamera per **Live**, ed elimina solo i file che scegli in **Memoria**.
- **Dallo slicer** FilMaNH legge solo i file di stampa che Bambu Studio e OrcaSlicer salvano quando stampi. Lo
  disattivi in [Rilevamento](#rilevamento).

**Nella rete** FilMaNH risponde solo se hai abbinato un telefono o attivato **Consenti stazione**. La connessione è
cifrata, i dati li ricevono solo i dispositivi abbinati (porta 47474 o una delle nove successive).

**Se il dispositivo principale è una stazione,** i dati sono lì, codici di accesso compresi. Questo computer ne prende
una copia delle scorte ogni 30 secondi.

**Su internet** FilMaNH va solo per questo:

- cercare e scaricare gli aggiornamenti, aggiornare il catalogo dei filamenti
- inviare e-mail tramite il tuo provider, se configuri una casella
- inviare le notifiche tramite ntfy, se lo attivi: solo il nome della stampante e l’evento, per le bobine anche il
  numero e il filamento
- leggere la pagina di un link del negozio, quando ne incolli uno
- verificare una partita IVA con il servizio VIES dell’UE, quando fai clic su **Verifica**
- l’indirizzo di Spoolman che inserisci tu

L’informativa completa sulla privacy: [DATENSCHUTZ.md](../DATENSCHUTZ.md) (in tedesco e inglese).

## 19. Domande frequenti

### Stampanti e connessione

**La stampante non viene trovata.** È accesa e nella stessa rete? Se è in un’altra, inserisci in Impostazioni ›
Stampanti quella rete o il suo indirizzo IP.

**Accanto alla stampante c’è «connessione …», anche se è accesa.** Le stampanti ammettono solo poche connessioni alla
volta. Anche Bambu Studio, OrcaSlicer e Home Assistant ne occupano una, l’app Bambu per telefono invece no. Chiudine
uno. FilMaNH continua a provare da solo e recupera la stampa.

**«macOS nega a FilMaNH l’accesso alla rete locale».** Attiva FilMaNH nelle Impostazioni di Sistema, in Privacy e
sicurezza › **Rete locale**, e riavvialo. Il pulsante **Apri Impostazioni di Sistema** nella panoramica ti porta lì.
Se è già attivo, disattivalo e riattivalo una volta.

**La stampante ha un nuovo indirizzo IP.** Dopo qualche minuto FilMaNH la ritrova da solo. Se non succede, in
Impostazioni › Stampanti fai clic su **Cerca nella rete** e poi su **Usa il nuovo indirizzo**.

**«Codice di accesso errato».** Il codice della stampante è cambiato, ad es. dopo un ripristino. Apri la stampante nella
barra laterale e inserisci lì quello nuovo.

**Devo attivare la modalità LAN o la modalità sviluppatore?** Con Bambu Lab e Snapmaker no. Anycubic, la Elegoo
Centauri Carbon 2 e quasi sempre anche Flashforge hanno bisogno della modalità LAN, vedi [Altre
stampanti](#altre-stampanti-sperimentale).

**Live non mostra nessuna immagine.** Se leggi «Il video via LAN è disattivato sulla stampante», attiva **LAN Mode
Liveview** sulla stampante. Se leggi «Videocamera occupata», chiudi le altre visualizzazioni dal vivo, ad es. in Bambu
Studio.

### Scorte e costi

**Le scorte non tornano.** [Pesa](#pesare) una volta la bobina. FilMaNH impara da ogni pesata e poi calcola in modo
più preciso.

**«Manca il prezzo» nei costi.** Una bobina della stampa non ha un prezzo. Inseriscilo in Bobina › **Modifica**, i
costi li ricalcola FilMaNH.

**Il computer era spento durante una stampa.** Non fa niente. All’avvio successivo FilMaNH recupera la stampa e la
addebita, anche se nel frattempo la stampante è spenta.

**Come ottengo una foto del pezzo finito?** Attiva il timelapse in Bambu Studio quando invii la stampa, vale per ogni
stampa singolarmente. Oppure aggiungi una tua foto nella stampa.

### Ricevere aiuto

**Qualcosa non funziona.** Scrivici su GitHub, meglio se subito dopo che è successo:

1. In FilMaNH vai in Impostazioni › Informazioni su FilMaNH › **Diagnostica** › **Copia**.
2. Su GitHub apri il modulo [Fehler melden / Report a bug](https://github.com/NikolausH76/FilMaNH/issues/new/choose) e
   incolla lì la diagnostica.

La diagnostica mostra che cosa hanno comunicato per ultimo le stampanti e che cosa ne ha fatto FilMaNH. Numeri di
serie, indirizzi, codici di accesso e nomi delle tue stampe non ci sono.

---

© 2026 N. Hass. FilMaNH è un progetto indipendente e non è affiliato ad alcun produttore di stampanti.
`;export{e as default};