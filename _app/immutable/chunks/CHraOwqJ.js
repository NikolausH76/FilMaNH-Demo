var e=`# FilMaNH Station – Manuale

La FilMaNH Station sta accanto alle tue stampanti: un display touch, se vuoi con bilancia, stampante di etichette e
lettore NFC. Lavora da sola o insieme a FilMaNH sul computer. Immagine, custodia ed elenco dei pezzi li trovi in
[FilMaNH-Station](https://github.com/NikolausH76/FilMaNH-Station).

1. [Modalità di funzionamento](#1-modalità-di-funzionamento)
2. [Avvio](#2-avvio)
3. [Pesare e bobine](#3-pesare-e-bobine)
4. [Stampanti](#4-stampanti)
5. [Cronologia, modelli e statistiche](#5-cronologia-modelli-e-statistiche)
6. [Progetti e vendite](#6-progetti-e-vendite)
7. [Impostazioni](#7-impostazioni)
8. [Chiavetta USB](#8-chiavetta-usb)
9. [Solo sul computer](#9-solo-sul-computer)

---

## 1. Modalità di funzionamento

Durante la configurazione decidi chi tiene l’inventario:

- **Questa stazione:** si collega da sola alle stampanti e addebita ogni stampa. Il computer non ti serve e può
  restare spento.
- **Computer:** FilMaNH sul computer tiene l’inventario, la stazione lo mostra e lo modifica. Per questo attiva
  **Consenti stazione** sul computer in Impostazioni › Stazione, poi scegli il computer sulla stazione e conferma il
  codice.

Puoi cambiare più tardi nelle **Impostazioni**, in **Computer e telefoni** › **Dispositivo principale**. Se comanda la
stazione, puoi comunque usare FilMaNH sul computer come sempre, vedi [Stazione come dispositivo
principale](README.md#stazione-come-dispositivo-principale).

### Senza display

La stazione funziona anche senza schermo. In questo caso tiene lei l’inventario, e tu la usi con FilMaNH sul computer
(dalla versione 2.1.5).

1. Scrivi l’immagine sulla scheda SD, collega cavo di rete e alimentazione e aspetta qualche minuto.
2. In FilMaNH, in Impostazioni › Stazione, fai clic su **Cerca stazione**. Lì si chiama **nuova, senza display**. Se
   non compare, inserisci il suo **Indirizzo IP**, che trovi nel router.
3. Fai clic su **Configura**, poi su **Trasferisci**.
4. Se vuoi il Wi-Fi, sceglilo lì con **Scegli Wi-Fi …** e poi stacca il cavo.

Una stazione nuova accetta solo il primo computer, quindi configurala subito dopo averla collegata.

**Hai perso il computer?** Crea sulla scheda SD, nell’unità \`bootfs\`, un file vuoto \`filmanh-neu-koppeln\` e avvia la
stazione. Accetta allora una volta un nuovo computer. I suoi dati restano.

Bilancia, stampante di etichette e lettore NFC sulla stazione hanno bisogno di un display. Se ne colleghi uno più
tardi, l’interfaccia si avvia da sola.

## 2. Avvio

Da qui arrivi ovunque: **Stampanti**, **Piano di stampa**, **Bobine**, **Pesa**, **Nuova bobina**, **Etichetta**,
**Cronologia**, **Modelli**, **Progetti**, **Statistiche**, **Vendite** e **Aiuto**. **Vendite** compare appena è
configurato sul computer.

**… da fare** raccoglie ciò che aspetta te: stampe senza bobina, differenze nell’AMS, manutenzione da fare o filamento
da asciugare.

In alto vedi bilancia e stampante di etichette, se sono collegate. Il punto indica il computer abbinato: verde
connesso, rosso no. All’estrema destra c’è il pulsante di spegnimento. **Spegni sempre prima la stazione da lì**, poi
stacca la spina.

**Personalizzare la schermata iniziale:** tieni premuto un riquadro. Poi puoi spostare i riquadri, nasconderli con il
meno e riprenderli dal basso. Al posto della scritta in alto può esserci il tuo logo, vedi
[Impostazioni](#7-impostazioni).

**Schermata di riposo:** dopo tre minuti senza tocchi la stazione mostra orologio, meteo e stampe in corso. Il modello
cresce insieme alla stampa. Il paesaggio sullo sfondo segue il tempo reale, l’ora del giorno e le stagioni. La sera
nella casa si accende la luce, alle 23:30 si spegne. Nei giorni di festa fuori succede qualcosa, a seconda del tuo
paese: fuochi d’artificio a San Silvestro, il coniglio a Pasqua, zucche a Halloween e altro ancora. Sotto la data vedi
quanti metri di filamento ti mancano ancora fino al quartier generale 49504. Conta tutto ciò che hai mai stampato. In
molti giorni si alterna con ciò che si festeggia da qualche parte nel mondo. In basso a destra vedi carico e
temperatura del Raspberry Pi e lo spazio libero su scheda e memoria USB.

Se non c’è nessuna stampa in corso, lo schermo si spegne dopo un’ora. Un tocco lo risveglia. La stazione continua
sempre a registrare.

## 3. Pesare e bobine

- **Pesa:** appoggia la bobina, scansionala o sceglila con **Scegli bobina**, poi **Applica**. Il peso a vuoto lo
  sottrae la stazione. Senza bilancia tocchi il peso e lo inserisci.
- **Nuova bobina:** dal catalogo, con il codice a barre o con un link del negozio. Con **Iniziata** il peso arriva
  dalla bilancia o lo inserisci tu. Se il colore manca nel catalogo, tocca **Altro colore**.
- **Etichetta:** stampa l’etichetta di una bobina, con **Residuo** anche quanto resta in quel momento.
- **Bobine:** tutte le tue scorte con ricerca e filtri. Aprendo una bobina puoi modificarla, segnarla come asciugata,
  archiviarla o eliminarla. Con **Seleziona** ne modifichi più di una insieme: posizione, etichette, asciugatura,
  archivio, negozio e prezzo.

### Lettore NFC

Con un lettore NFC la stazione riconosce una bobina appena la avvicini. Ti servono il modulo PN532 (V3) e quattro
cavi:

1. Sul modulo metti l’interruttore 1 su ON e l’interruttore 2 su OFF (I²C).
2. Spegni la stazione e staccala dalla corrente.
3. Collega i cavi ai pin del Raspberry Pi:

   | PN532 | Raspberry Pi |
   |---|---|
   | VCC | Pin 1 (3,3 V, non 5 V) |
   | SDA | Pin 3 |
   | SCL | Pin 5 |
   | GND | Pin 9 |

4. Accendi e nelle **Impostazioni**, in **Sistema**, metti il **Lettore NFC** su **Attivo**. Sotto compare allora
   **connessa**.

Il Raspberry Pi Touch Display 2 trova posto accanto: il suo cavo di alimentazione va sulla fila esterna, rosso sul pin
2, nero sul pin 6. Se un giorno leggi **Il lettore NFC è bloccato**, spegni la stazione e staccala un attimo dalla
corrente. Se non basta, controlla i cavi.

**Si usa così:**

- **Leggere:** avvicina il tag e la bobina si apre. Quando pesi o stampi un’etichetta viene selezionata subito.
- **Scrivere:** nella bobina tocca **NFC** e tieni vicino il tag finché compare **Tag scritto**. Deve essere un
  NTAG215 o più grande. Poi puoi scriverne un secondo per l’altro lato. **Crea e scrivi NFC** fa entrambe le cose in
  un colpo.
- **Tag sconosciuto:** in **Quale bobina è?** tocca la bobina giusta.
- **Le bobine originali di Bambu Lab e Snapmaker** hanno già un chip. Tocca **Nuova bobina** e **NFC** e avvicinale,
  prima un lato, poi l’altro. Produttore, materiale, colore e peso netto arrivano dal chip.
- **Rimuovere un tag:** nella bobina tocca la matita, poi due volte l’identificativo del tag.

Le bobine Bambu le riconosce anche una Snapmaker U1 con Extended Firmware: se la stazione conosce entrambi i lati,
finiscono da sole nella testina giusta. L’AMS di Bambu Lab invece riconosce solo i propri chip, non i tag.

Prusament e le altre bobine con OpenPrintTag hanno un altro tipo di chip, che questo modulo non può leggere. Per
quelle usa il telefono.

Se è il computer a tenere l’inventario, per l’NFC gli serve FilMaNH 2.1.1 o successivo.

## 4. Stampanti

La stampante scelta è in grande a sinistra, con stampa in corso, tempo rimanente e bobine nell’AMS. A destra passi alle
altre. **Mostra tutte le stampanti** affianca tutte le immagini dal vivo. Ci sono anche le tue telecamere.

- **Immagine dal vivo:** ciò che vede la videocamera. Con alcune marche la stazione la accende per questo e poi la
  spegne.
- **Temperatura:** durante la stampa vedi ugello, piatto e camera. Toccali per vedere le curve.
- **È venuto bene?** La stazione lo chiede dopo una stampa completata. **Scarto** la conta come fallita, senza risposta
  vale come riuscita.
- **Dettagli:** slot, luce interna, memoria, manutenzione e impostazioni della stampante.
- **Non connessa?** Sotto **Dettagli** trovi la causa e cosa fare. Un nuovo codice di accesso lo inserisci direttamente
  lì.
- **Controlla file di stampa:** il filamento basta, e quanto costa la stampa? Il file arriva dal computer o dalla
  chiavetta USB.

**Con le dita:** due dita ingrandiscono ogni pagina, anche l’immagine dal vivo, poi un dito la sposta. Un doppio tocco
avvicina e torna indietro. Nella vista 3D un dito ruota il modello, due dita lo ingrandiscono e lo spostano.

Il consumo viene addebitato da solo dopo ogni stampa. Se la stazione non trova una bobina adatta, la stampa ti aspetta
nella cronologia in **Da fare**.

Quali stampanti funzionano e che cosa impostare su di esse lo trovi nel manuale per il computer, in [Snapmaker
U1](README.md#snapmaker-u1) e [Altre stampanti](README.md#altre-stampanti-sperimentale).

### Piano di stampa

**Piano di stampa** mostra per ogni stampante che cosa viene dopo e se il filamento è già caricato. **Tutte** mostra
il piano intero.

**Pianifica una stampa** comincia dal file di stampa, poi scegli **Quantità**, **Pronto entro** e **Ordine**.
**Annota** mette da parte una stampa per ora solo con il nome. Tocca una stampa per passarla a un’altra stampante,
spuntarla o modificarla. Come FilMaNH le distribuisce è spiegato in [Piano di stampa](README.md#8-piano-di-stampa).

## 5. Cronologia, modelli e statistiche

- **Cronologia:** **Da fare** mostra ciò che non è ancora addebitato, **Tutte** il resto con ricerca e filtri. **CSV**
  finisce sulla chiavetta USB.
- **Modelli:** il tuo [catalogo dei modelli](README.md#11-modelli) con tempo di stampa, peso e costi. Puoi segnare i
  modelli e metterli nel piano di stampa con **Pianifica**. Se un modello ha difetti, lo leggi accanto, ad es. **3
  fori**. Per aggiungere, ordinare e riparare serve il computer.
- **Statistiche:** costi al mese, dove vanno i soldi, colori, stampe fallite e altro. Tocca un mese per vederlo giorno
  per giorno.

## 6. Progetti e vendite

I **Progetti** qui li puoi creare, completare con ore di lavoro, numero di pezzi e ricarico, e concludere.

**Vendite** mostra che cosa è in corso:

- **Ordini** per data di consegna, con produzione, stato delle consegne e ciò che è a magazzino
- **Fatture** con importi aperti e in ritardo. **Registra pagamento** si può fare qui, il PDF va sulla chiavetta USB.
- **Preventivi**, **Clienti** con i loro **Promemoria** e **Fatturato**
- **Articoli** con scorta e posto a magazzino

Se l’ordine ha una **Finitura**, **Spunta** apre i passaggi in grande: **Tutte** spunta il totale, **+** e **−**
contano pezzo per pezzo. I passaggi si stabiliscono al computer.

### Articoli

Tocca Vendite › **Articoli** o scansiona l’etichetta sullo scaffale. Con **Metti a magazzino** e **Preleva** cambi la
scorta, con **Conta** la imposti sulla quantità contata. **Annulla** nella **Cronologia** toglie un movimento. **Posto
a magazzino** e **Scorta minima** si cambiano con un tocco, **Etichetta** ne stampa una.

Se i pezzi scarseggiano, l’articolo compare in **Ristampare**. **Pianifica** mette la stampa nel piano di stampa. I
nuovi articoli li crei sul computer, e lì li colleghi anche al loro file di stampa, vedi [Scorta e posto a
magazzino](README.md#scorta-e-posto-a-magazzino).

## 7. Impostazioni

A sinistra ci sono le sezioni, a destra imposti:

- **Stampanti:** aggiungerle e configurarle, insieme alle tue telecamere di rete.
- **Notifiche:** per ogni evento, se avvisano computer e telefono, e **Anche con l’app del telefono chiusa** tramite
  ntfy. Di più in [Notifiche](README.md#notifiche).
- **Schermo e meteo:** schermata iniziale, il tuo logo, chiaro o scuro, **Colori** vivaci o neutri, **Aspetto della
  bobina** originale o trasparente, luminosità (Touch Display 2) e **Ruota lo schermo di 180°**. Per la schermata di
  riposo: la tua località per il meteo (dati di Open-Meteo.com), l’animazione e quando scatta **Schermo spento**, se
  vuoi **Anche durante la stampa**.
- **Suoni:** per «finito» ed «errore», anche i tuoi dalla chiavetta USB.
- **Costi** e **Rilevamento:** valgono sul dispositivo principale. In **Rilevamento** ci sono anche **Ore di riposo**
  e **Tempo per il cambio** per il piano di stampa.
- **Stampante di etichette:** una Brother QL via USB o un’altra, ad es. Dymo LabelWriter, Zebra o una stampante di
  rete. Con i fogli stabilisci da dove partire con **Inizia dall’etichetta**.
- **Computer e telefoni:** **Dispositivo principale**, dispositivi abbinati e **Abbina telefono**. In **File di stampa
  dal computer** abbini un computer che manda alla stazione i file di Bambu Studio e OrcaSlicer. Se FilMaNH su quel
  computer è già collegato alla stazione, lo fa da solo.
- **Dati:** **Backup**, **Esportazione e importazione**, **Spoolman** e il **Catalogo** dei filamenti.
- **Sistema:** Wi-Fi, paese e ora, lingua, **Lettore NFC**, aggiornamenti, **Riavvia** e **Spegni**.

Il tuo logo (PNG, JPG, WebP o SVG) arriva **Da chiavetta USB** o da FilMaNH sul computer in Impostazioni › Stazione.
Dal computer funziona solo se la stazione è il dispositivo principale.

## 8. Chiavetta USB

Tutto ciò che la stazione scrive su una chiavetta finisce nella cartella \`FilMaNH-Station\`: backup, esportazione,
bobine e cronologia (CSV), documenti (PDF) e la diagnostica per segnalare un problema.

Dalla chiavetta può leggere file di stampa da controllare, elenchi di bobine (CSV), suoni tuoi, il tuo logo e, come
dispositivo principale, un’esportazione. Un elenco di bobine si importa in Impostazioni › Dati › **Esportazione e
importazione**, con la stessa anteprima e assegnazione delle colonne di FilMaNH sul computer.

## 9. Solo sul computer

Alcune cose richiedono tastiera e spazio, e per questo si fanno solo con FilMaNH sul computer:

- scrivere preventivi e fatture, sollecitare, annullare
- creare e modificare clienti, articoli e ordini
- spese, fatture ricorrenti, imposte, archivio e DATEV
- configurare azienda e carta intestata
- aggiungere modelli, ripararli e aprirli nello slicer

Se sulla stazione tocchi uno di questi pulsanti, ti dice dove continuare. Se non hai ancora FilMaNH sul computer,
mostra un codice QR per il download gratuito per Mac e Windows.
`;export{e as default};