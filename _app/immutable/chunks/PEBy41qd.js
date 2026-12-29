var e=`# FilMaNH Station – Podręcznik

FilMaNH Station stoi obok twoich drukarek: to ekran dotykowy, na życzenie z wagą, drukarką etykiet i czytnikiem NFC.
Działa samodzielnie albo razem z FilMaNH na komputerze. Obraz systemu, obudowę i listę części znajdziesz w
[FilMaNH-Station](https://github.com/NikolausH76/FilMaNH-Station).

1. [Tryby pracy](#1-tryby-pracy)
2. [Start](#2-start)
3. [Ważenie i szpule](#3-ważenie-i-szpule)
4. [Drukarki](#4-drukarki)
5. [Historia, modele i statystyki](#5-historia-modele-i-statystyki)
6. [Projekty i sprzedaż](#6-projekty-i-sprzedaż)
7. [Ustawienia](#7-ustawienia)
8. [Pamięć USB](#8-pamięć-usb)
9. [Tylko na komputerze](#9-tylko-na-komputerze)

---

## 1. Tryby pracy

Podczas konfiguracji decydujesz, kto prowadzi stan magazynu:

- **Ta stacja:** sama łączy się z drukarkami i odlicza każdy wydruk. Komputer nie jest potrzebny i może być wyłączony.
- **Komputer:** stan prowadzi FilMaNH na komputerze, a stacja go pokazuje i edytuje. Na komputerze w Ustawienia ›
  Stacja włącz **Zezwól na stację**, na stacji wybierz komputer i potwierdź kod.

Później zmienisz to w **Ustawienia** w sekcji **Komputery i telefony** › **Urządzenie główne**. Jeśli stan prowadzi
stacja, i tak możesz używać FilMaNH na komputerze jak zwykle, zobacz [Stacja jako urządzenie
główne](README.md#stacja-jako-urządzenie-główne).

### Bez ekranu

Stacja działa też bez ekranu. Wtedy to ona prowadzi stan, a ty obsługujesz ją w FilMaNH na komputerze (od wersji
2.1.5).

1. Zapisz obraz na karcie SD, podłącz kabel sieciowy i zasilanie i odczekaj kilka minut.
2. W FilMaNH w Ustawienia › Stacja kliknij **Szukaj stacji**. Nazywa się tam **nowa, bez ekranu**. Jeśli się nie
   pojawi, wpisz jej **Adres IP** z routera.
3. Kliknij **Skonfiguruj**, a potem **Przenieś**.
4. Jeśli chcesz używać Wi-Fi, wybierz je tam przez **Wybierz Wi-Fi …**, a potem odłącz kabel.

Nowa stacja przyjmuje tylko pierwszy komputer, więc skonfiguruj ją zaraz po podłączeniu.

**Nie masz już tamtego komputera?** Utwórz na karcie SD, na dysku \`bootfs\`, pusty plik \`filmanh-neu-koppeln\` i uruchom
stację. Przyjmie wtedy jeden raz nowy komputer. Jej dane zostają.

Waga, drukarka etykiet i czytnik NFC na stacji wymagają ekranu. Gdy później go podłączysz, interfejs uruchomi się sam.

## 2. Start

Stąd dojdziesz wszędzie: **Drukarki**, **Plan druku**, **Szpule**, **Zważ**, **Nowa szpula**, **Etykieta**,
**Historia**, **Modele**, **Projekty**, **Statystyki**, **Sprzedaż** i **Pomoc**. **Sprzedaż** pojawia się, gdy jest
skonfigurowana na komputerze.

**… do zrobienia** zbiera to, co na ciebie czeka: wydruki bez szpuli, rozbieżności w AMS, konserwację do wykonania lub
filament, który warto wysuszyć.

U góry widzisz wagę i drukarkę etykiet, jeśli są podłączone. Kropka pokazuje sparowany komputer: zielona, gdy jest
połączony, czerwona, gdy nie. Całkiem po prawej jest przycisk wyłączania. **Zawsze najpierw wyłącz stację właśnie
tam**, zanim odłączysz ją od prądu.

**Dostosowanie ekranu startowego:** przytrzymaj kafelek. Możesz wtedy przesuwać kafelki, ukrywać je minusem i
przywracać z paska u dołu. Zamiast napisu u góry może być twoje własne logo, zobacz [Ustawienia](#7-ustawienia).

**Ekran spoczynku:** po trzech minutach bez dotyku stacja pokazuje zegar, pogodę i trwające wydruki. Model rośnie
razem z wydrukiem. Krajobraz w tle podąża za prawdziwą pogodą, porą dnia i porami roku. Wieczorem w domu zapala się
światło, o 23:30 gaśnie. W święta na zewnątrz coś się dzieje, zależnie od twojego kraju: fajerwerki w sylwestra, zając
na Wielkanoc, dynie w Halloween i sporo więcej. Pod datą widzisz, ile metrów filamentu brakuje ci jeszcze do kwatery
głównej 49504. Liczy się wszystko, co kiedykolwiek wydrukowano. W wiele dni na zmianę widać tam, co świętuje się
gdzieś na świecie. W prawym dolnym rogu widać obciążenie i temperaturę Raspberry Pi oraz wolne miejsce na karcie i
pamięci USB.

Gdy nic się nie drukuje, ekran gaśnie po godzinie. Dotknięcie go budzi. Stacja zapisuje wydruki przez cały czas.

## 3. Ważenie i szpule

- **Zważ:** połóż szpulę, zeskanuj ją lub wskaż przez **Wybierz szpulę**, potem **Zastosuj**. Masę pustej szpuli
  stacja odejmuje sama. Bez wagi dotknij masy i wpisz ją.
- **Nowa szpula:** z katalogu, przez kod kreskowy lub link do sklepu. Przy opcji **Napoczęta** masa pochodzi z wagi
  albo wpisujesz ją ręcznie. Jeśli koloru nie ma w katalogu, dotknij **Inny kolor**.
- **Etykieta:** drukuje etykietę szpuli, z opcją **Pozostało** także to, ile jest na niej w tej chwili.
- **Szpule:** cały twój zapas z wyszukiwaniem i filtrami. W szpuli możesz ją edytować, oznaczyć jako wysuszoną,
  zarchiwizować lub usunąć. Przyciskiem **Zaznacz** zmienisz kilka naraz: lokalizację, etykiety, suszenie, archiwum,
  sklep i cenę.

### Czytnik NFC

Z czytnikiem NFC stacja rozpoznaje szpulę, gdy tylko ją do niego przyłożysz. Potrzebujesz modułu PN532 (V3) i czterech
kabli:

1. Na module ustaw przełącznik 1 na ON, a przełącznik 2 na OFF (I²C).
2. Wyłącz stację i odłącz ją od prądu.
3. Podłącz kable do złącza szpilkowego Raspberry Pi:

   | PN532 | Raspberry Pi |
   |---|---|
   | VCC | Pin 1 (3,3 V, nie 5 V) |
   | SDA | Pin 3 |
   | SCL | Pin 5 |
   | GND | Pin 9 |

4. Włącz stację i w **Ustawienia** w sekcji **System** ustaw **Czytnik NFC** na **Wł.** Poniżej widać wtedy
   **połączono**.

Raspberry Pi Touch Display 2 zmieści się obok: jego kabel zasilający trafia na zewnętrzny rząd, czerwony na pin 2, a
czarny na pin 6. Jeśli kiedyś pojawi się **Czytnik NFC się zawiesił**, wyłącz stację i odłącz ją na chwilę od prądu.
Jeśli to nie pomoże, sprawdź kable.

**Tak go używasz:**

- **Odczyt:** przyłóż naklejkę, a otworzy się szpula. Przy ważeniu i przy etykiecie zostaje od razu wybrana.
- **Zapisywanie:** w szpuli dotknij **NFC** i przyłóż naklejkę, aż pojawi się **Naklejka zapisana**. Musi to być
  NTAG215 lub większa. Potem możesz zapisać drugą naklejkę na drugą stronę. **Dodaj i zapisz NFC** robi jedno i drugie
  za jednym razem.
- **Nieznana naklejka:** w oknie **Która to szpula?** dotknij właściwej szpuli.
- **Oryginalne szpule Bambu Lab i Snapmaker** mają już chip. Dotknij **Nowa szpula** i **NFC** i przyłóż szpulę,
  najpierw jedną, potem drugą stroną. Producent, materiał, kolor i masa netto pochodzą z chipa.
- **Usuwanie naklejki:** w szpuli dotknij ołówka, a potem dwa razy identyfikatora naklejki.

Szpule Bambu rozpoznaje też Snapmaker U1 z firmware Extended: jeśli stacja zna obie strony, szpule same trafiają do
właściwej głowicy. AMS firmy Bambu Lab rozpoznaje natomiast tylko własne chipy, a nie naklejki.

Prusament i inne szpule z OpenPrintTag mają inny rodzaj chipa, którego ten moduł nie odczyta. Użyj do nich telefonu.

Jeśli stan prowadzi komputer, do NFC potrzebuje FilMaNH od wersji 2.1.1.

## 4. Drukarki

Wybrana drukarka jest duża po lewej, z bieżącym wydrukiem, pozostałym czasem i szpulami w AMS. Po prawej przechodzisz do
innych. **Pokaż wszystkie drukarki** pokazuje wszystkie podglądy na żywo obok siebie. Także z twoich własnych kamer.

- **Podgląd na żywo:** to, co widzi kamera. W niektórych markach stacja włącza ją na ten czas, a potem znów wyłącza.
- **Temperatura:** podczas druku widzisz dyszę, stół i komorę. Dotknij ich, aby zobaczyć krzywe.
- **Czy się udał?** Stacja pyta o to po ukończonym wydruku. **Odpad** liczy go jako nieudany, bez odpowiedzi uchodzi za
  dobry.
- **Szczegóły:** gniazda, oświetlenie wnętrza, pamięć, konserwacja i ustawienia drukarki.
- **Brak połączenia?** Pod **Szczegóły** zobaczysz przyczynę i co pomoże. Nowy kod dostępu wpiszesz od razu tam.
- **Sprawdź plik druku:** czy filamentu wystarczy i ile kosztuje wydruk? Plik pochodzi z komputera lub z pendrive’a.

**Obsługa palcami:** dwoma palcami powiększysz każdą stronę, także podgląd na żywo, a jednym ją potem przesuniesz.
Dwukrotne dotknięcie przybliża i z powrotem oddala. W widoku 3D jeden palec obraca model, a dwa powiększają i
przesuwają.

Zużycie jest odliczane samo po każdym wydruku. Jeśli stacja nie znajdzie pasującej szpuli, wydruk czeka na ciebie w
historii w **Otwarte**.

Które drukarki działają i co w nich ustawić, przeczytasz w podręczniku dla komputera w sekcjach [Snapmaker
U1](README.md#snapmaker-u1) i [Inne drukarki](README.md#inne-drukarki-eksperymentalne).

### Plan druku

**Plan druku** pokazuje dla każdej drukarki, co jest następne i czy filament jest już włożony. **Wszystkie** pokazuje
cały plan.

**Zaplanuj wydruk** zaczyna się od pliku druku, potem wybierasz **Ilość**, **Gotowe do** i **Zlecenie**. **Zanotuj**
zapisuje wydruk na razie tylko z nazwą. Dotknij wydruku, aby przełożyć go na inną drukarkę, odznaczyć lub zmienić. Jak
FilMaNH rozdziela wydruki, przeczytasz w rozdziale [Plan druku](README.md#8-plan-druku).

## 5. Historia, modele i statystyki

- **Historia:** **Otwarte** pokazuje to, co nie jest jeszcze odliczone, a **Wszystkie** całą resztę z wyszukiwaniem i
  filtrami. **CSV** trafia na pendrive.
- **Modele:** twój [katalog modeli](README.md#11-modele) z czasem druku, masą i kosztem. Możesz oznaczać modele i
  przez **Zaplanuj** dodawać je do planu druku. Jeśli model ma błędy, widać to obok, np. **Dziury: 3**. Dodawanie,
  porządkowanie i naprawianie odbywa się na komputerze.
- **Statystyki:** koszty miesięcznie, na co idą pieniądze, kolory, nieudane wydruki i więcej. Dotknij miesiąca, aby
  zobaczyć go dzień po dniu.

## 6. Projekty i sprzedaż

**Projekty** możesz tu tworzyć, uzupełniać o czas pracy, liczbę sztuk i narzut oraz kończyć.

**Sprzedaż** pokazuje, co się właśnie dzieje:

- **Zlecenia** według terminu dostawy, z produkcją, stanem dostaw i tym, co jest w magazynie
- **Faktury** z kwotami otwartymi i po terminie. **Zarejestruj płatność** działa tutaj, a PDF trafia na pendrive.
- **Oferty**, **Klienci** i ich **Przypomnienia** oraz **Przychód**
- **Artykuły** ze stanem i miejscem w magazynie

Jeśli zlecenie ma **Wykończenie**, **Odhacz** otwiera kroki w dużym widoku: **Wszystkie** odhacza całość, **+** i
**−** liczą sztuka po sztuce. Kroki ustalasz na komputerze.

### Artykuły

Dotknij Sprzedaż › **Artykuły** lub zeskanuj etykietę na regale. Przez **Przyjmij** i **Wydaj** zmieniasz stan, a
przez **Policz** ustawiasz go na policzoną ilość. **Cofnij** w **Historia** wycofuje ruch. **Miejsce w magazynie** i
**Minimalny zapas** zmienisz, dotykając ich, a **Etykieta** drukuje etykietę.

Gdy zaczyna brakować, artykuł pojawia się w **Dodrukuj**. **Zaplanuj** dodaje wydruk do planu druku. Nowe artykuły
tworzysz na komputerze, tam też łączysz je z plikiem druku, zobacz [Stan magazynowy i
miejsce](README.md#stan-magazynowy-i-miejsce).

## 7. Ustawienia

Po lewej są sekcje, po prawej zmieniasz ustawienia:

- **Drukarki:** dodawanie i konfiguracja, a także własne kamery sieciowe.
- **Powiadomienia:** dla każdego zdarzenia, czy powiadamiają komputer i telefon, oraz **Także przy zamkniętej aplikacji
  w telefonie** przez ntfy. Więcej w sekcji [Powiadomienia](README.md#powiadomienia).
- **Ekran i pogoda:** ekran startowy, własne logo, jasny lub ciemny wygląd, **Kolory** kolorowe lub neutralne,
  **Wygląd szpuli** oryginalna lub przezroczysta, jasność (Touch Display 2) i **Obróć ekran o 180°**. Dla ekranu
  spoczynku: twoja miejscowość do pogody (dane z Open-Meteo.com), animacja i kiedy zadziała **Wyłącz ekran**, na
  życzenie **Także podczas druku**.
- **Dźwięki:** dla „gotowe” i „błąd”, także własne z pendrive’a.
- **Koszty** i **Śledzenie:** obowiązują na urządzeniu głównym. W **Śledzenie** są też **Godziny ciszy** i **Czas na
  zmianę** dla planu druku.
- **Drukarka etykiet:** Brother QL przez USB lub inna, na przykład Dymo LabelWriter, Zebra albo drukarka w sieci. Przy
  arkuszach **Zacznij od etykiety** ustala, od którego miejsca zacząć.
- **Komputery i telefony:** **Urządzenie główne**, sparowane urządzenia i **Sparuj telefon**. W **Pliki druku z
  komputera** sparujesz komputer, który wysyła stacji pliki z Bambu Studio i OrcaSlicer. Jeśli FilMaNH na tym komputerze
  jest już połączony ze stacją, robi to sam.
- **Dane:** **Kopie zapasowe**, **Eksport i import**, **Spoolman** i **Katalog** filamentów.
- **System:** Wi-Fi, kraj i czas, język, **Czytnik NFC**, aktualizacje, **Uruchom ponownie** i **Wyłącz**.

Własne logo (PNG, JPG, WebP lub SVG) pobierzesz **Z pendrive’a** albo z FilMaNH na komputerze w Ustawienia › Stacja. Z
komputera działa to tylko wtedy, gdy stacja jest urządzeniem głównym.

## 8. Pamięć USB

Wszystko, co stacja zapisuje na pendrivie, trafia do folderu \`FilMaNH-Station\`: kopie zapasowe, eksport, szpule i
historia (CSV), dokumenty (PDF) i diagnostyka do zgłoszenia błędu.

Odczytać z niego może pliki druku do sprawdzenia, listy szpul (CSV), własne dźwięki, twoje logo, a jako urządzenie
główne także eksport. Listę szpul importujesz w Ustawienia › Dane › **Eksport i import**, z takim samym podglądem i
przypisaniem kolumn jak w FilMaNH na komputerze.

## 9. Tylko na komputerze

Niektóre rzeczy wymagają klawiatury i miejsca, dlatego działają tylko w FilMaNH na komputerze:

- pisanie ofert i faktur, wezwania do zapłaty, anulowanie
- tworzenie i edycja klientów, artykułów i zleceń
- wydatki, faktury cykliczne, podatki, archiwum i DATEV
- konfiguracja firmy i papieru firmowego
- dodawanie modeli, naprawianie ich i otwieranie w slicerze

Gdy dotkniesz takiego przycisku, stacja powie ci, gdzie to zrobić. Jeśli nie masz jeszcze FilMaNH na komputerze,
pokaże kod QR do bezpłatnego pobrania dla Maca i Windows.
`;export{e as default};