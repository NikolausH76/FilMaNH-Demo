var e=`# FilMaNH per Android – Manuale

Con l’app hai FilMaNH a portata di mano allo scaffale e alla stampante: scansioni, pesi e carichi le bobine, segui la
stampa, addebiti le stampe. Il telefono lavora insieme a FilMaNH sul tuo computer o sulla tua stazione, in modo
cifrato e solo nella rete di casa. Lì restano anche i tuoi dati.

1. [Installazione](#1-installazione)
2. [Abbinamento](#2-abbinamento)
3. [Stampanti](#3-stampanti)
4. [Cronologia](#4-cronologia)
5. [Bobine](#5-bobine)
6. [Nuova bobina](#6-nuova-bobina)
7. [Scansione](#7-scansione)
8. [Vendite](#8-vendite)
9. [Impostazioni](#9-impostazioni)
10. [Widget](#10-widget)
11. [Domande frequenti](#11-domande-frequenti)

---

## 1. Installazione

Ti serve Android 9 o successivo.

1. Scarica sul telefono
   **[FilMaNH-Android.apk](https://github.com/NikolausH76/FilMaNH/releases/latest/download/FilMaNH-Android.apk)**,
   oppure scansiona il codice QR sulla [pagina principale](../README.md#download).
2. Apri il file. La prima volta Android chiede se il browser può installare app. Consentilo.
3. Tocca **Installa**.

Aggiornamenti: installa il nuovo APK allo stesso modo. Abbinamento e impostazioni restano. Se c’è una nuova versione,
in alto nell’app compare **Nuova versione dell’app … – tocca per scaricare**.

## 2. Abbinamento

<img src="images/android-start.png" width="240" alt="Avvio">

FilMaNH deve essere aperto sul computer o sulla stazione, e il telefono deve essere nella stessa rete Wi-Fi.

1. Sul computer: **Impostazioni › Telefono › Mostra codice QR**. Se l’inventario lo tiene la stazione, allora lì:
   **Impostazioni › Computer e telefoni › Abbina telefono**.
2. Sul telefono tocca **Abbina al computer**, scansiona il codice e conferma con **Abbina**. La prima volta Android
   chiede l’accesso alla fotocamera, consentilo. Va bene anche l’app della fotocamera.

Vuoi prima dare un’occhiata? **Prova con dati di esempio** mostra l’app con bobine inventate, senza computer. Ciò che
modifichi lì non viene salvato.

## 3. Stampanti

<p>
  <img src="images/android-drucker.png" width="240" alt="Stampanti">
  <img src="images/android-slot.png" width="240" alt="Slot">
  <img src="images/android-live.png" width="240" alt="Immagine dal vivo">
  <img src="images/android-temperatur.png" width="240" alt="Temperatura">
  <img src="images/android-kameras.png" width="240" alt="Telecamere">
</p>

Qui vedi tutte le stampanti, che cosa stampano e quanto manca ancora. Sotto ci sono le bobine nell’AMS, ognuna nel suo
colore. Lo slot caricato è evidenziato. Tratteggiato significa che c’è del filamento, ma FilMaNH non sa di quale
bobina. Sulla Snapmaker U1 al loro posto ci sono le quattro testine da **T1** a **T4**.

- **Fotocamera:** apre l’**Immagine dal vivo**.
- **Telecamere:** mostra tutte le immagini insieme, appena ci sono due telecamere.
- **Temperature:** sono sotto la stampa in corso. Toccale per vedere le curve.
- **Lampadina:** accende e spegne la luce interna.
- **Toccare uno slot:** carica una bobina o toglila con **Lo slot è vuoto**. Le bobine adatte sono in alto. Con
  **Scansiona etichetta** è ancora più veloce.
- **È venuto bene?** compare dopo una stampa completata. **Scarto** la conta come fallita, senza risposta vale come
  riuscita.

Se la stampante comunica qualcosa di diverso da quanto registrato, l’app chiede **Quale bobina c’è dentro?** Tocca
semplicemente la risposta giusta, ad es. **C’è #…** o **Sì, tolta**. Trovi i dettagli in [Confronto con la
stampante](README.md#confronto-con-la-stampante).

**Non connessa?** Tocca **Verifica connessione**. L’app ti dice qual è la causa e cosa fare.

Se una stampa non è addebitata, lo leggi in cima. Un tocco porta alla [Cronologia](#4-cronologia).

### Piano di stampa

<p>
  <img src="images/android-druckplan.png" width="240" alt="Piano di stampa">
  <img src="images/android-druckplan-druck.png" width="240" alt="Stampa pianificata">
</p>

**Piano di stampa** nella pagina delle stampanti mostra che cosa viene dopo, quando sarebbe pronto e se il filamento è
caricato. La prossima stampa te la dice anche la notifica alla fine di una stampa.

Aprendo una stampa puoi:

- passarla a un’altra stampante con **Stampa su**
- cambiare **Quantità**, **Pronto entro** e **Può stampare di notte**
- scegliere **Segna come stampato** o rimuoverla

**+** annota una stampa con un nome. I file di stampa li aggiungi sul computer o sulla stazione.

### Modelli

<p>
  <img src="images/android-modelle.png" width="240" alt="Modelli">
  <img src="images/android-modell.png" width="240" alt="Modello">
</p>

**Modelli** nella pagina delle stampanti è il tuo catalogo del computer, con tempo di stampa, peso e costi.
**Preferito** e **Da stampare** segnano un modello, **Pianifica** lo mette nel piano di stampa. Per aggiungere e
ordinare serve il [computer](README.md#11-modelli).

## 4. Cronologia

<p>
  <img src="images/android-verlauf.png" width="240" alt="Cronologia">
  <img src="images/android-druck.png" width="240" alt="Stampa">
</p>

Tutte le tue stampe, la più recente in alto. **Non addebitata** mostra quelle il cui consumo non è ancora stato
scalato dalle bobine.

**Addebitare:** apri la stampa, per ogni filamento tocca **Scegli bobina** e poi **Addebita**. Se manca il file di
stampa, con **Inserisci consumo …** indichi tu bobina e grammi. Se non è chiaro com’è finita la stampa, scegli
**Completata** o **Annullata …** con lo strato.

**Scatta foto** e **Scegli foto** aggiungono un’immagine alla stampa. Toccala per vederla in grande o eliminarla.

### Progetti

<p>
  <img src="images/android-projekte.png" width="240" alt="Progetti">
  <img src="images/android-projekt.png" width="240" alt="Progetto">
</p>

**Progetti** in alto nella cronologia raccoglie le stampe che vanno insieme, con costi, prezzo di vendita e foto.
**+** ne crea uno.

- **Aggiungi stampe:** tocca le stampe, poi **Aggiungi** in alto. La × ne toglie una.
- **Aggiungi parte acquistata:** viti, LED e tutto ciò che serve ancora, con quantità, prezzo e foto.
- **Modifica:** nome, cliente e nota, e poi **Manodopera**, **Pezzi** e **Ricarico** per il prezzo di vendita.
- **Concludi** ed **Elimina progetto** sono in **Altro** (…). Le stampe restano.

Come nasce il prezzo è spiegato in [Progetti](README.md#10-progetti) nel manuale per il computer.

## 5. Bobine

<p>
  <img src="images/android-spulen.png" width="240" alt="Bobine">
  <img src="images/android-spule.png" width="240" alt="Bobina">
  <img src="images/android-spule-aktionen.png" width="240" alt="Bobina: azioni">
</p>

Tutte le tue scorte. In alto cerchi per numero, marca, colore o materiale, sotto filtri, ad es. **Quasi vuota** o
**Senza etichetta**. L’icona accanto a **Bobine** ordina per numero, residuo o marca.

**Più di una insieme:** Tieni premuta una bobina e poi tocca le altre. Sotto **Modifica** trovi posizione, etichette,
asciugatura, dati d’acquisto e archiviazione.

Una bobina mostra residuo, posizione, prezzo e ogni addebito. Ecco che cosa puoi fare lì:

- **Metti nello slot:** scegli stampante e slot.
- **Scatta foto:** vale per tutte le bobine di questo filamento.
- **Asciugata oggi:** azzera il promemoria per l’asciugatura.
- **Altra bobina come questa:** per la prossima bobina dello stesso tipo.
- **Stampa etichetta:** sulla stampante configurata sul computer o sulla stazione. In **Senza etichetta** stampi tutte
  quelle mancanti in una volta.
- **Scansiona EAN:** ricorda il codice a barre, così l’app riconosce la prossima bobina.
- **Archivia:** per le bobine vuote. **Ripristina** le riporta indietro.
- **Elimina …:** per le bobine create per sbaglio, finché nessuna stampa è addebitata a loro.

Con le stelle valuti il filamento. Toccando di nuovo la stessa stella cancelli la valutazione.

### Pesare

<img src="images/android-wiegen.png" width="240" alt="Pesa">

Metti la bobina sulla bilancia, rocchetto compreso, digita il peso, fatto. Il peso a vuoto lo sottrae FilMaNH. Se non
lo conosce, inseriscilo prima in **Modifica** alla voce **Bobina vuota**.

### Modificare

<img src="images/android-bearbeiten.png" width="240" alt="Modifica">

**Modifica** in alto a destra apre tutti i dati. Marca, prodotto, materiale, colore e scorta minima valgono per tutte
le bobine di questo tipo, il resto solo per questa. Il colore lo scegli dalla libreria dei colori o lo digiti come
valore (#RRGGBB), **+** ne aggiunge altri per i filamenti sfumati.

Se cambi il prezzo di una bobina con cui hai già stampato, **Ricalcola i costi delle stampe passate con il nuovo
prezzo** aggiorna anche le vecchie stampe.

### Acquisti

<img src="images/android-einkauf.png" width="240" alt="Acquisti">

Il carrello sopra l’elenco mostra che cosa conviene riacquistare: ciò che è sotto la scorta minima, ciò che finisce
nelle prossime quattro settimane e ciò che è quasi vuoto. **Condividi** passa la lista ad altri. Funziona anche senza
connessione, comodo in negozio.

### Tag NFC

<img src="images/android-aufkleber.png" width="240" alt="Scrivi tag">

Con un tag NFC sulla bobina basta avvicinare il telefono. L’antenna di solito è al centro del retro. Se l’NFC è
spento, l’app propone **Attiva**.

- **Scrivere:** nella bobina tocca **Scrivi tag** e tieni il tag vicino al telefono finché compare **Tag scritto**.
- **Leggere:** in **Scansiona** avvicina il telefono al tag. Funziona anche con l’app chiusa, basta che il telefono
  sia sbloccato.
- **Tag sconosciuto:** l’app mostra che cosa contiene e chiede **Quale bobina è?** Un tocco lo assegna.
- **Bobine con chip di fabbrica:** alcuni produttori, ad es. Prusament, applicano un chip nel formato aperto
  OpenPrintTag. Se la bobina non è ancora nel tuo inventario, **Crea nuova bobina** la aggiunge con colore, peso
  netto, peso a vuoto ed EAN presi dal chip.
- **Rimuovere:** nella bobina tocca l’identificativo del tag, poi **Rimuovi**.

Ti servono tag di tipo NTAG215 o più grandi. FilMaNH scrive nel formato aperto OpenSpool, che leggono anche altri
programmi. Una bobina può avere più tag, ad es. uno per lato.

## 6. Nuova bobina

<p>
  <img src="images/android-neue-spule.png" width="240" alt="Nuova bobina">
  <img src="images/android-farbe.png" width="240" alt="Colore">
</p>

Tocca **+** in basso a destra nell’elenco delle bobine e cerca il tuo filamento. In alto ci sono quelli che hai già
avuto, sotto il catalogo. Se non lo trovi, usa **Filamento personalizzato**. Prezzo, posizione e tutto il resto sono
facoltativi. Poi **Crea**.

**Numero:** se lo lasci vuoto, FilMaNH prende il prossimo. Se hai un tuo sistema lo inserisci tu, anche quello di una
bobina vuota e archiviata. Con più bobine vale per la prima.

Subito dopo puoi scegliere **Scrivi tag** o **Stampa etichetta**, con più bobine un tag dopo l’altro.

## 7. Scansione

Inquadra, al resto pensa l’app. **Scansiona** riconosce:

- **Etichetta di una bobina:** la apre.
- **Codice a barre (EAN)** sulla bobina o sulla scatola: mostra le tue bobine di quel tipo o ne crea una nuova. Se
  preferisci scrivere sullo schermo grande, usa **Continua sul computer**.
- **Etichetta di un articolo:** apre l’[articolo](#articoli) con scorta e posto a magazzino.
- **Link di un negozio:** **Invia al computer** apre lì **Nuova bobina**, e FilMaNH legge nome e prezzo dalla pagina.
- **Tag NFC:** vedi [Tag NFC](#tag-nfc).
- **Codice di abbinamento:** abbina al computer.

## 8. Vendite

<p>
  <img src="images/android-verkauf.png" width="240" alt="Vendite">
  <img src="images/android-rechnung.png" width="240" alt="Fattura">
</p>

**Vendite** compare appena è configurato sul computer o quando hai articoli con scorta. In alto c’è ciò che è aperto,
in ritardo e da sollecitare.

Una fattura mostra il suo PDF e quanto manca ancora. **Condividi …** la inoltra, la fattura elettronica è già dentro.
**Registra pagamento** propone l’importo aperto, entro il termine dello sconto cassa anche quello ridotto. Emettere,
sollecitare e annullare si può solo sul computer.

### Ordini

<p>
  <img src="images/android-auftraege.png" width="240" alt="Ordini">
  <img src="images/android-auftrag.png" width="240" alt="Ordine">
</p>

Gli ordini in corso per data di consegna, quelli in ritardo in rosso. La barra mostra quanto è consegnato, l’icona
della stampante che c’è una stampa in corso.

Nell’ordine vedi produzione, voci, scorta e documenti, e chiami direttamente il **Referente**. La bandierina in alto
imposta lo **Stato** a mano. **Stato dai documenti** lo fa di nuovo aggiornare da solo. Per creare ordini e scrivere
documenti serve il computer.

In **Finitura** spunti i passaggi: il cerchio vale per tutti i pezzi, un tocco sul numero inserisce solo una parte. I
passaggi si stabiliscono al computer.

### Articoli

<p>
  <img src="images/android-artikel-liste.png" width="240" alt="Articoli">
  <img src="images/android-artikel.png" width="240" alt="Un articolo con scorta">
</p>

Quanti ce ne sono ancora sullo scaffale? Scansiona l’etichetta o cerca l’articolo nell’elenco.

- **Metti a magazzino** e **Preleva:** scegli la quantità con **−** e **+**, poi tocca. **Annulla** torna indietro.
- **Conta:** imposta la scorta sulla quantità contata.
- **Posto a magazzino:** toccalo e cambialo.
- **Ristampare:** mostra se il filamento basta. **Pianifica** mette la stampa nel [piano di stampa](#piano-di-stampa).

I nuovi articoli li crei sul computer.

### Clienti e promemoria

<p>
  <img src="images/android-kunde.png" width="240" alt="Cliente">
  <img src="images/android-wiedervorlagen.png" width="240" alt="Promemoria">
</p>

**Clienti** ti mostra indirizzo, referenti, fatturato e importi aperti. **Chiama**, **E-mail** e **Mappa** ti portano
subito lì. Dopo una chiamata partita dalla scheda, l’app ti propone di annotarla.

**Registra attività** annota una chiamata, un’e-mail, un incontro o un **Promemoria**, che ti avvisa in un giorno
preciso.

**Promemoria** li raccoglie da tutti i clienti, **Da fare** e **Più avanti**. Il cerchio ne spunta uno. Per sbaglio?
Nella scheda lo riporti indietro con il segno di spunta accanto (**Riapri**).

**Aggiungi al calendario** porta promemoria, date di consegna e scadenze delle fatture nel calendario del telefono. Lì
confermi la voce; FilMaNH non legge il tuo calendario. Se una data cambia, tocca di nuovo ed elimina la voce vecchia.

## 9. Impostazioni

<img src="images/android-einstellungen.png" width="240" alt="Impostazioni">

L’ingranaggio in alto a destra.

- **Aspetto:** Sistema, Chiaro o Scuro, **Immagine di sfondo** attiva o no.
- **Lingua:** sette tra cui scegliere. Un tocco apre le impostazioni di Android.
- **Computer:** connessione e versione. **Abbina di nuovo** cambia computer, **Dissocia** toglie l’abbinamento.
- **Notifiche:** durante una stampa vedi avanzamento e fine. Quando è completata, rispondi nella notifica con **Bene** o
  **Scarto**. In più arrivano i problemi con il motivo, **Pausa in arrivo** e quello che attivi per il telefono sul
  computer, in Impostazioni › **Notifiche**.
- **Notifiche anche con l’app chiusa:** Disattivato in partenza. Se lo attivi, arrivano subito con l’app libera ntfy:
  installala, copia l’argomento, tocca **+** in ntfy e incollalo. Vengono inviati solo il nome della stampante e
  l’evento, per le bobine anche il numero e il filamento, mai il nome della stampa, tramite ntfy.sh. **Bene** e
  **Scarto** lì non ci sono. L’interruttore vale per tutti i telefoni di questo computer.
- **Manuale**, **Segnala un problema** e **Sostieni FilMaNH** (Ko-fi).

## 10. Widget

Il widget **Stampe** mostra nella schermata Home fino a tre stampe in corso con avanzamento e fine. Tieni premuto su
un punto libero, poi **Widget** › **FilMaNH** › **Stampe**.

Android lo aggiorna circa ogni 30 minuti. Se apri l’app, è subito aggiornato. Senza connessione resta l’ultimo stato
con l’ora.

## 11. Domande frequenti

**«Computer non raggiungibile»?** FilMaNH è aperto, e il telefono è nella stessa rete Wi-Fi? Finché manca la
connessione, l’app mostra l’ultimo stato.

**PC Windows?** Spesso blocca il firewall. Sul computer, in **Impostazioni › Telefono**, fai clic su **Consenti**
accanto a **Firewall di Windows**.

**«L’app e FilMaNH sul computer non sono compatibili»?** Aggiorna entrambi all’ultima versione.

**Funziona anche fuori casa?** No. L’app comunica con il computer solo nella rete di casa, su internet non va nulla.
Solo le notifiche tramite ntfy ti arrivano anche fuori casa, se lo attivi.

**Perché non da Google Play?** Per ora l’app arriva come file da installare. Google Play è previsto.

**Nessuna notifica «Stampa completata»?** Android chiude la notifica dopo al massimo sei ore al giorno e quando chiude
l’app. Aprila e si riparte.

**Più telefoni?** Sì, ognuno viene abbinato separatamente.
`;export{e as default};