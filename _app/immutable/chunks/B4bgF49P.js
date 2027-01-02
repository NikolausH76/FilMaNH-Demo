var e=`# FilMaNH na Androida – Podręcznik

Dzięki aplikacji masz FilMaNH pod ręką przy regale i przy drukarce: skanujesz, ważysz i wkładasz szpule, zaglądasz do
trwającego wydruku, odliczasz zużycie. Telefon współpracuje z FilMaNH na twoim komputerze lub twojej stacji, w sposób
szyfrowany i tylko w sieci domowej. Tam też zostają twoje dane.

1. [Instalacja](#1-instalacja)
2. [Parowanie](#2-parowanie)
3. [Drukarki](#3-drukarki)
4. [Historia](#4-historia)
5. [Szpule](#5-szpule)
6. [Nowa szpula](#6-nowa-szpula)
7. [Skanowanie](#7-skanowanie)
8. [Sprzedaż](#8-sprzedaż)
9. [Ustawienia](#9-ustawienia)
10. [Widżet](#10-widżet)
11. [Częste pytania](#11-częste-pytania)

---

## 1. Instalacja

Potrzebujesz Androida 9 lub nowszego.

1. Pobierz na telefonie
   **[FilMaNH-Android.apk](https://github.com/NikolausH76/FilMaNH/releases/latest/download/FilMaNH-Android.apk)** albo
   zeskanuj kod QR na [stronie głównej](../README.md#download).
2. Otwórz plik. Za pierwszym razem Android zapyta, czy przeglądarka może instalować aplikacje. Zezwól na to.
3. Stuknij **Zainstaluj**.

Aktualizacje: zainstaluj nowy plik APK w ten sam sposób. Parowanie i ustawienia zostają. Gdy pojawi się nowa wersja, u
góry aplikacji widać **Nowa wersja aplikacji … – stuknij, aby pobrać**.

## 2. Parowanie

<img src="images/android-start.png" width="240" alt="Start">

FilMaNH musi działać na komputerze lub na stacji, a telefon musi być w tej samej sieci Wi-Fi.

1. Na komputerze: **Ustawienia › Telefon › Pokaż kod QR**. Jeśli stan prowadzi stacja, to na niej: **Ustawienia ›
   Komputery i telefony › Sparuj telefon**.
2. Na telefonie stuknij **Sparuj z komputerem**, zeskanuj kod i potwierdź przyciskiem **Sparuj**. Za pierwszym razem
   Android zapyta o kamerę, zezwól na nią. Możesz też użyć aplikacji aparatu.

Chcesz się najpierw rozejrzeć? **Zobacz przykładowe dane** pokazuje aplikację ze zmyślonymi szpulami, zupełnie bez
komputera. To, co tam zmienisz, nie jest zapisywane.

## 3. Drukarki

<p>
  <img src="images/android-drucker.png" width="240" alt="Drukarki">
  <img src="images/android-slot.png" width="240" alt="Gniazdo">
  <img src="images/android-live.png" width="240" alt="Podgląd na żywo">
  <img src="images/android-temperatur.png" width="240" alt="Temperatura">
  <img src="images/android-kameras.png" width="240" alt="Kamery">
</p>

Tu widzisz wszystkie drukarki, co drukują i jak długo to jeszcze potrwa. Poniżej są szpule w AMS, każda w swoim
kolorze. Załadowane gniazdo jest zaznaczone. Przerywana linia oznacza, że jest tam filament, ale FilMaNH nie wie,
która to szpula. W Snapmaker U1 widać w tym miejscu cztery głowice, od **T1** do **T4**.

- **Kamera:** otwiera **Podgląd na żywo**.
- **Kamery:** pokazują wszystkie obrazy naraz, gdy są co najmniej dwie kamery.
- **Temperatury:** są pod bieżącym wydrukiem. Dotknij ich, aby zobaczyć krzywe.
- **Żarówka:** włącza i wyłącza oświetlenie wnętrza.
- **Stuknięcie gniazda:** włóż szpulę albo wyjmij ją przez **Gniazdo jest puste**. Pasujące szpule są u góry. Jeszcze
  szybciej pójdzie przez **Skanuj etykietę**.
- **Czy się udał?** pojawia się po ukończonym wydruku. **Odpad** liczy go jako nieudany, bez odpowiedzi uchodzi za
  dobry.

Jeśli drukarka zgłasza coś innego, niż jest wpisane, aplikacja pyta: **Która szpula jest w środku?** Po prostu stuknij
właściwą odpowiedź, np. **Jest #…** lub **Tak, wyjęta**. Więcej o tym w sekcji [Porównanie z
drukarką](README.md#porównanie-z-drukarką).

**Brak połączenia?** Dotknij **Sprawdź połączenie**. Aplikacja powie, w czym problem i co pomoże.

Jeśli jakiś wydruk nie jest odliczony, widać to na samej górze. Jedno stuknięcie prowadzi do [Historii](#4-historia).

### Plan druku

<p>
  <img src="images/android-druckplan.png" width="240" alt="Plan druku">
  <img src="images/android-druckplan-druck.png" width="240" alt="Zaplanowany wydruk">
</p>

**Plan druku** na stronie drukarek pokazuje, co jest następne, kiedy byłoby gotowe i czy filament jest włożony.
Następny wydruk podaje ci też powiadomienie na koniec wydruku.

W wydruku możesz:

- przełożyć go na inną drukarkę przez **Drukuj na**
- zmienić **Ilość**, **Gotowe do** i **Może drukować w nocy**
- wybrać **Oznacz jako wydrukowane** albo go usunąć

**+** notuje wydruk z samą nazwą. Pliki druku dodajesz na komputerze lub na stacji.

### Modele

<p>
  <img src="images/android-modelle.png" width="240" alt="Modele">
  <img src="images/android-modell.png" width="240" alt="Model">
</p>

**Modele** na stronie drukarek to twój katalog z komputera, z czasem druku, masą i kosztem. **Ulubiony** i **Chcę
wydrukować** oznaczają model, **Zaplanuj** dodaje go do planu druku. Dodawanie i porządkowanie odbywa się na
[komputerze](README.md#11-modele).

## 4. Historia

<p>
  <img src="images/android-verlauf.png" width="240" alt="Historia">
  <img src="images/android-druck.png" width="240" alt="Wydruk">
</p>

Wszystkie twoje wydruki, najnowszy u góry. **Nie odliczono** pokazuje te, których zużycie nie jest jeszcze odjęte od
szpul.

**Odliczanie:** otwórz wydruk, przy każdym filamencie stuknij **Wybierz szpulę**, a potem **Odlicz**. Jeśli brakuje
pliku druku, przez **Wprowadź zużycie …** wpisujesz szpulę i gramy samodzielnie. Jeśli nie wiadomo, jak skończył się
wydruk, wybierz **Wydrukowano** albo **Anulowano …** z warstwą.

**Zrób zdjęcie** i **Wybierz zdjęcie** dodają zdjęcie do wydruku. Stuknij je, aby je powiększyć lub usunąć.

### Projekty

<p>
  <img src="images/android-projekte.png" width="240" alt="Projekty">
  <img src="images/android-projekt.png" width="240" alt="Projekt">
</p>

**Projekty** u góry historii zbierają wydruki, które należą do siebie, z kosztami, ceną sprzedaży i zdjęciami. **+**
tworzy nowy projekt.

- **Dodaj wydruki:** stuknij wydruki, a potem u góry **Dodaj**. Znak × wyjmuje wydruk z projektu.
- **Dodaj część kupioną:** śruby, diody LED i co jeszcze jest potrzebne, z ilością, ceną i zdjęciem.
- **Edytuj:** nazwa, klient i notatka, a do ceny sprzedaży **Czas pracy**, **Sztuki** i **Narzut**.
- **Zakończ** i **Usuń projekt** znajdziesz pod **Więcej** (…). Wydruki przy tym zostają.

Jak powstaje cena, przeczytasz w rozdziale [Projekty](README.md#10-projekty) podręcznika dla komputera.

## 5. Szpule

<p>
  <img src="images/android-spulen.png" width="240" alt="Szpule">
  <img src="images/android-spule.png" width="240" alt="Szpula">
  <img src="images/android-spule-aktionen.png" width="240" alt="Szpula: akcje">
</p>

Cały twój zapas. U góry szukasz według numeru, producenta, koloru lub materiału, poniżej filtrujesz, np. **Prawie
pusta** lub **Bez etykiety**. Symbol obok **Szpule** sortuje według numeru, pozostałej ilości lub producenta.

**Kilka naraz:** Przytrzymaj jedną szpulę, a potem dotknij pozostałych. Pod **Zmień** znajdziesz lokalizację, etykiety,
suszenie, dane zakupu i archiwizację.

Szpula pokazuje pozostałą ilość, lokalizację, cenę i każdy wpis zużycia. Oto, co możesz tam zrobić:

- **Włóż do gniazda:** wybierz drukarkę i gniazdo.
- **Zrób zdjęcie:** dotyczy wszystkich szpul tego filamentu.
- **Wysuszono dziś:** zeruje przypomnienie o suszeniu.
- **Kolejna szpula jak ta:** dla następnej rolki tego samego rodzaju.
- **Drukuj etykietę:** na drukarce skonfigurowanej na komputerze lub na stacji. W **Bez etykiety** wydrukujesz
  wszystkie brakujące naraz.
- **Skanuj EAN:** zapamiętuje kod kreskowy, aby aplikacja rozpoznała następną rolkę.
- **Archiwizuj:** dla pustych szpul. **Przywróć** to cofa.
- **Usuń …:** dla szpul utworzonych przez pomyłkę, dopóki nie odliczono z nich żadnego wydruku.

Gwiazdkami oceniasz filament. Ponowne stuknięcie tej samej gwiazdki usuwa ocenę.

### Ważenie

<img src="images/android-wiegen.png" width="240" alt="Ważenie">

Połóż szpulę z filamentem na wadze, wpisz masę, gotowe. Masę pustej szpuli FilMaNH odejmuje. Jeśli jej nie zna, wpisz
ją najpierw w **Edytuj** w polu **Pusta szpula**.

### Edycja

<img src="images/android-bearbeiten.png" width="240" alt="Edycja">

**Edytuj** w prawym górnym rogu otwiera wszystkie dane. Producent, produkt, materiał, kolor i minimalny zapas dotyczą
wszystkich szpul tego rodzaju, reszta tylko tej jednej. Kolor wybierasz z biblioteki kolorów lub wpisujesz jako
wartość koloru (#RRGGBB), **+** dodaje kolejne dla filamentu gradientowego.

Jeśli zmienisz cenę szpuli, z której już drukowano, **Przelicz koszty wcześniejszych wydruków według nowej ceny**
przeliczy stare wydruki od nowa.

### Zakupy

<img src="images/android-einkauf.png" width="240" alt="Zakupy">

Koszyk nad listą pokazuje, co warto dokupić: to, co jest poniżej minimalnego zapasu, co skończy się w ciągu
najbliższych czterech tygodni i co jest prawie puste. **Udostępnij** przekazuje listę dalej. Działa ona też bez
połączenia, co przydaje się w sklepie.

### Naklejki NFC

<img src="images/android-aufkleber.png" width="240" alt="Zapisz naklejkę">

Z naklejką NFC na szpuli wystarczy przyłożyć do niej telefon. Antena znajduje się zwykle na środku tylnej ścianki.
Jeśli NFC jest wyłączone, aplikacja proponuje **Włącz**.

- **Zapisywanie:** w szpuli stuknij **Zapisz naklejkę** i przyłóż naklejkę do telefonu, aż pojawi się **Naklejka
  zapisana**.
- **Odczyt:** w **Skanuj** przyłóż telefon do naklejki. Działa to także wtedy, gdy aplikacja jest zamknięta, telefon
  musi być tylko odblokowany.
- **Nieznana naklejka:** aplikacja pokazuje, co na niej jest, i pyta: **Która to szpula?** Jedno stuknięcie ją
  przypisuje.
- **Szpule z fabrycznym chipem:** niektórzy producenci, np. Prusament, umieszczają chip w otwartym formacie
  OpenPrintTag. Jeśli szpuli nie ma jeszcze w stanie, **Utwórz nową szpulę** doda ją z kolorem, masą netto, masą
  pustej szpuli i kodem EAN z chipa.
- **Usuwanie:** w szpuli stuknij identyfikator naklejki, a potem **Usuń**.

Potrzebujesz naklejek typu NTAG215 lub większych. FilMaNH zapisuje je w otwartym formacie OpenSpool, który odczytują
też inne programy. Szpula może mieć kilka naklejek, np. po jednej z każdej strony.

## 6. Nowa szpula

<p>
  <img src="images/android-neue-spule.png" width="240" alt="Nowa szpula">
  <img src="images/android-farbe.png" width="240" alt="Kolor">
</p>

Stuknij **+** w prawym dolnym rogu listy szpul i wyszukaj swój filament. U góry są te, które już kiedyś były u ciebie,
poniżej katalog. Jeśli nigdzie go nie ma, wybierz **Własny filament**. Cena, lokalizacja i cała reszta są dobrowolne.
Potem **Utwórz**.

**Numer:** gdy zostawisz puste pole, FilMaNH weźmie następny. We własnym systemie wpisujesz go samodzielnie, także
numer pustej, zarchiwizowanej szpuli. Przy kilku szpulach dotyczy pierwszej.

Zaraz potem możesz wybrać **Zapisz naklejkę** albo **Drukuj etykietę**, przy kilku szpulach naklejka po naklejce.

## 7. Skanowanie

Skieruj kamerę, resztę zrobi aplikacja. **Skanuj** rozpoznaje:

- **Etykieta szpuli:** otwiera szpulę.
- **Kod kreskowy (EAN)** na rolce lub pudełku: pokazuje twoje szpule z tym kodem albo tworzy nową. Jeśli wolisz pisać
  na dużym ekranie, wybierz **Kontynuuj na komputerze**.
- **Etykieta artykułu:** otwiera [artykuł](#artykuły) ze stanem i miejscem w magazynie.
- **Link do sklepu:** **Wyślij do komputera** otwiera tam **Nowa szpula**, a FilMaNH odczytuje ze strony nazwę i cenę.
- **Naklejka NFC:** zobacz [Naklejki NFC](#naklejki-nfc).
- **Kod parowania:** paruje z komputerem.

## 8. Sprzedaż

<p>
  <img src="images/android-verkauf.png" width="240" alt="Sprzedaż">
  <img src="images/android-rechnung.png" width="240" alt="Faktura">
</p>

**Sprzedaż** pojawia się, gdy tylko skonfigurujesz ją na komputerze albo masz artykuły ze stanem magazynowym. U góry
widać, co jest otwarte, po terminie i do upomnienia.

Faktura pokazuje swój PDF i to, ile jeszcze brakuje. **Udostępnij …** wysyła ją dalej, e-faktura jest już w środku.
**Zarejestruj płatność** proponuje otwartą kwotę, a w terminie skonta także kwotę po jego odliczeniu. Wystawianie,
wezwania do zapłaty i anulowanie działają tylko na komputerze.

### Zlecenia

<p>
  <img src="images/android-auftraege.png" width="240" alt="Zlecenia">
  <img src="images/android-auftrag.png" width="240" alt="Zlecenie">
</p>

Trwające zlecenia według terminu dostawy, przekroczone na czerwono. Pasek pokazuje, ile już dostarczono, a symbol
drukarki, że właśnie trwa druk.

W zleceniu widzisz produkcję, pozycje, stan magazynowy i dokumenty, a z sekcji **Osoba kontaktowa** zadzwonisz od
razu. Chorągiewka u góry ustawia **Status** ręcznie. **Status z dokumentów** sprawia, że znów zmienia się sam.
Tworzenie zleceń i pisanie dokumentów odbywa się na komputerze.

W sekcji **Wykończenie** odhaczasz kroki: kółko dotyczy wszystkich sztuk, dotknięcie liczby wpisuje tylko część. Kroki
ustalasz na komputerze.

### Artykuły

<p>
  <img src="images/android-artikel-liste.png" width="240" alt="Artykuły">
  <img src="images/android-artikel.png" width="240" alt="Artykuł ze stanem magazynowym">
</p>

Ile sztuk leży jeszcze na regale? Zeskanuj etykietę albo znajdź artykuł na liście.

- **Przyjmij** i **Wydaj:** wybierz ilość przez **−** i **+**, potem stuknij. **Cofnij** to wycofuje.
- **Policz:** ustawia stan na policzoną ilość.
- **Miejsce w magazynie:** stuknij i zmień.
- **Dodrukuj:** pokazuje, czy wystarczy filamentu. **Zaplanuj** dodaje wydruk do [planu druku](#plan-druku).

Nowe artykuły tworzysz na komputerze.

### Klienci i przypomnienia

<p>
  <img src="images/android-kunde.png" width="240" alt="Klient">
  <img src="images/android-wiedervorlagen.png" width="240" alt="Przypomnienia">
</p>

**Klienci** to adresy, osoby kontaktowe, przychód i otwarte kwoty pod ręką. **Zadzwoń**, **E-mail** i **Mapa**
prowadzą prosto do celu. Po rozmowie rozpoczętej z karty klienta aplikacja proponuje jej zapisanie.

**Zapisz aktywność** notuje rozmowę, e-mail, spotkanie lub **Przypomnienie**, które odezwie się w wybranym dniu.

**Przypomnienia** zbierają je od wszystkich klientów, **Do zrobienia** i **Później**. Kółko odhacza przypomnienie.
Przez pomyłkę? Na karcie klienta przywrócisz je znacznikiem obok (**Otwórz ponownie**).

**Dodaj do kalendarza** wpisuje przypomnienia, terminy dostawy i terminy płatności faktur do kalendarza w telefonie.
Wpis zatwierdzasz tam, FilMaNH nie czyta twojego kalendarza. Jeśli termin się zmieni, dotknij jeszcze raz i usuń stary
wpis.

## 9. Ustawienia

<img src="images/android-einstellungen.png" width="240" alt="Ustawienia">

Koło zębate w prawym górnym rogu.

- **Wygląd:** Systemowy, Jasny lub Ciemny, **Obraz tła** włączony lub wyłączony.
- **Język:** siedem do wyboru. Stuknięcie otwiera ustawienia Androida.
- **Komputer:** połączenie i wersja. **Sparuj ponownie** zmienia komputer, **Usuń parowanie** kończy parowanie.
- **Powiadomienia:** podczas wydruku widzisz postęp i koniec. Gdy jest gotowy, odpowiadasz od razu w powiadomieniu:
  **Dobry** lub **Odpad**. Do tego dochodzą usterki z przyczyną, **Zaraz pauza** i wszystko, co włączysz dla telefonu na
  komputerze w Ustawienia › **Powiadomienia**.
- **Powiadomienia także przy zamkniętej aplikacji:** Domyślnie wyłączone. Po włączeniu docierają od razu przez wolną
  aplikację ntfy: zainstaluj ją, skopiuj temat, dotknij **+** w ntfy i wklej. Wysyłane są tylko nazwa drukarki i
  zdarzenie, przy szpulach także numer i filament, nigdy nazwa wydruku, przez ntfy.sh. Przycisków **Dobry** i **Odpad**
  tam nie ma. Przełącznik dotyczy wszystkich telefonów przy tym komputerze.
- **Instrukcja**, **Zgłoś problem** i **Wesprzyj FilMaNH** (Ko-fi).

## 10. Widżet

Widżet **Wydruki** pokazuje na ekranie głównym do trzech trwających wydruków z postępem i końcem. Przytrzymaj puste
miejsce, potem **Widżety** › **FilMaNH** › **Wydruki**.

Android odświeża go mniej więcej co 30 minut. Gdy otworzysz aplikację, od razu jest aktualny. Bez połączenia widać
ostatni stan z godziną.

## 11. Częste pytania

**„Komputer nieosiągalny”?** Czy FilMaNH działa, a telefon jest w tej samej sieci Wi-Fi? Dopóki nie ma połączenia,
aplikacja pokazuje ostatni stan.

**Komputer z Windows?** Połączenie często blokuje zapora. Na komputerze w **Ustawienia › Telefon** przy **Zapora
systemu Windows** kliknij **Zezwól**.

**„Aplikacja i FilMaNH na komputerze nie pasują do siebie”?** Zaktualizuj oba programy do najnowszej wersji.

**Czy to działa też poza domem?** Nie. Aplikacja rozmawia z komputerem tylko w twojej sieci domowej, do internetu nic
nie trafia. Tylko powiadomienia przez ntfy dotrą do ciebie także poza domem, jeśli to włączysz.

**Dlaczego nie z Google Play?** Aplikacja jest na razie dostępna jako plik do zainstalowania. Google Play jest w
planach.

**Brak powiadomienia „Wydruk ukończony”?** Android wyłącza powiadomienia po najwyżej sześciu godzinach dziennie oraz
wtedy, gdy zamyka aplikację. Otwórz ją, a znów zadziałają.

**Kilka telefonów?** Tak, każdy paruje się osobno.
`;export{e as default};