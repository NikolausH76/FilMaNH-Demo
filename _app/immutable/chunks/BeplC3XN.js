var e=`# FilMaNH – Podręcznik

FilMaNH wie, ile filamentu zostało na twoich szpulach. Po każdym wydruku sam odlicza zużycie. Program działa na twoim
komputerze, bez konta i bez chmury.

Dopiero zaczynasz? Na początek wystarczy [Szybki start](#szybki-start). Resztę sprawdzisz wtedy, gdy będzie potrzebna.

- [Szybki start](#szybki-start)

1. [Instalacja](#1-instalacja)
2. [Pierwsza konfiguracja](#2-pierwsza-konfiguracja)
3. [Jak działa FilMaNH](#3-jak-działa-filmanh)
4. [Przegląd](#4-przegląd)
5. [Szpule](#5-szpule)
6. [Drukarki](#6-drukarki)
7. [Sprawdź plik druku](#7-sprawdź-plik-druku)
8. [Plan druku](#8-plan-druku)
9. [Historia](#9-historia)
10. [Projekty](#10-projekty)
11. [Modele](#11-modele)
12. [Statystyki](#12-statystyki)
13. [Zakupy](#13-zakupy)
14. [Sprzedaż](#14-sprzedaż)
15. [Ustawienia](#15-ustawienia)
16. [Praca w tle](#16-praca-w-tle)
17. [Klawiatura i skaner](#17-klawiatura-i-skaner)
18. [Dane i prywatność](#18-dane-i-prywatność)
19. [Częste pytania](#19-częste-pytania)

---

## Szybki start

Pięć kroków do pierwszego wydruku, który rozliczy się sam:

1. **Zainstaluj i uruchom.** Drukarki i komputer muszą być w tej samej sieci. Więcej o tym w rozdziale
   [Instalacja](#1-instalacja).
2. **Dodaj drukarki.** Przy pierwszym uruchomieniu FilMaNH sam ich szuka. Każdą potwierdzasz osobno.
3. **Wpisz szpule.** Szpule Bambu z RFID FilMaNH rozpoznaje po włożeniu. Przy wszystkich innych kliknij **Nowa
   szpula** i wpisz na przykład „sunlu petg biały”. Resztę uzupełni katalog.
4. **Przypisz szpule.** Kliknij gniazdo przy drukarce i wybierz, która szpula w nim jest.
5. **Drukuj jak zawsze.** Gdy wydruk się skończy, zużycie jest już odliczone.

Nic więcej nie musisz ustawiać. Najlepiej pozwól FilMaNH działać w tle, wtedy nie umknie mu żaden wydruk. Wolisz, żeby
ktoś cię oprowadził? Włącz **Przewodnik**: przy pierwszym uruchomieniu albo później w Ustawienia › **Pomoc**.

**A co dalej?**

| Chcę … | Tu jest opis |
|---|---|
| wiedzieć, czy filamentu wystarczy na wydruk | [Sprawdź plik druku](#7-sprawdź-plik-druku) |
| zobaczyć, ile kosztował wydruk | [Historia](#9-historia) i [Koszty](#koszty) |
| zaplanować kilka wydruków | [Plan druku](#8-plan-druku) |
| mieć dokładny stan szpul | [Ważenie](#ważenie) |
| nakleić na szpule etykiety lub naklejki NFC | [Etykiety](#etykiety) |
| uporządkować swoje modele 3D | [Modele](#11-modele) |
| używać telefonu | [iPhone](iphone.md) i [Android](android.md) |
| wystawiać faktury | [Sprzedaż](#14-sprzedaż) |
| wiedzieć, co jest nie tak | [Częste pytania](#19-częste-pytania) |

## 1. Instalacja

Aktualna wersja jest na GitHubie w [Releases](https://github.com/NikolausH76/FilMaNH/releases/latest).

**Mac** (Apple Silicon i Intel): otwórz \`FilMaNH….dmg\` i przeciągnij FilMaNH do folderu „Aplikacje”. Przy
pierwszym uruchomieniu macOS zapyta, czy otworzyć aplikację pobraną z internetu. Firma Apple ją sprawdziła, możesz się
zgodzić.

Nie uruchamiaj FilMaNH bezpośrednio z obrazu DMG, bo tam nie działają aktualizacje. Jeśli już się to stało, w
Przeglądzie pomoże przycisk **Przenieś do Aplikacji**.

**Windows 10 i 11** (64-bit): uruchom \`FilMaNH….exe\`. Jeśli pojawi się komunikat „System Windows ochronił
ten komputer”, kliknij **Więcej informacji**, a potem **Uruchom mimo to**. Uprawnienia administratora nie są
potrzebne.

**Na drukarce** w przypadku Bambu Lab i Snapmaker U1 nie trzeba niczego zmieniać. Anycubic, Elegoo Centauri Carbon 2 i
zwykle także Flashforge potrzebują trybu LAN, zobacz [Inne drukarki](#inne-drukarki-eksperymentalne).

**Zapora:** jeśli jakaś stoi między komputerem a drukarką Bambu, muszą być otwarte te porty: 8883 (stan), 990 (pliki
druku), a dla kamery 322 (wideo) lub 6000 (pojedyncze obrazy).

## 2. Pierwsza konfiguracja

Przy pierwszym uruchomieniu FilMaNH proponuje **Przewodnik**. Razem z tobą wszystko skonfiguruje, a potem pokaże każdą
część programu. Opisywane miejsce dostaje ramkę, a głos objaśnia je po niemiecku lub angielsku. Przycisk z głośnikiem
go wycisza, strzałki przechodzą między krokami, Esc kończy przewodnik.

Potem FilMaNH szuka drukarek w sieci i przy każdej pyta, czy ją dodać.

![Znaleziono drukarkę](images/02-setup-suche.png)

- **Kod dostępu:** FilMaNH pobiera go z Bambu Studio lub OrcaSlicer, jeśli któryś z nich jest skonfigurowany na
  komputerze. W przeciwnym razie znajdziesz go na drukarce w **Ustawienia › WLAN**.
- **Hasło** (tylko Prusa): jest na drukarce w **Ustawienia › Sieć › PrusaLink**.
- **Cena zakupu:** nieobowiązkowa. Dzięki niej FilMaNH wlicza do kosztów zużycie drukarki.
- **Nie znaleziono drukarki?** Może jest w innej sieci, na przykład w tej dla urządzeń smart home. Wpisz wtedy tę
  sieć, np. \`192.168.2\`, albo od razu adres IP drukarki.

Jeśli na karcie pamięci są już jakieś wydruki, decydujesz, co się z nimi stanie:

![Wydruki na karcie pamięci](images/03-setup-karte.png)

- **Zacznij od teraz:** stare wydruki zostają pominięte.
- **Dodaj wcześniejsze wydruki do historii:** zobaczysz je w Historii i w Modelach. Nic nie zostanie odliczone ze
  szpul i nie liczą się w Statystykach.

Na koniec są jeszcze dwa pytania: **Cena prądu** i to, czy FilMaNH ma się włączać razem z komputerem (**Uruchamiaj z
systemem**). Najlepiej się zgódź, wtedy nie umknie mu żaden wydruk.

Nie masz teraz czasu? **Skonfiguruj później** pomija wszystko. Wrócisz do tego w Ustawienia › Drukarki.

## 3. Jak działa FilMaNH

**Każda szpula ma numer**, #001, #002 i tak dalej, oraz pozostałą ilość. Gdy jest w AMS lub na zewnętrznym uchwycie,
jest przypisana do tego gniazda. Szpule Bambu z RFID FilMaNH przypisuje sam. Przy wszystkich innych pyta raz, która to
szpula.

**Po każdym wydruku zużycie jest odliczane.** FilMaNH odczytuje z pliku druku, ile filamentu zużyto z którego gniazda,
i odlicza to ze szpuli. Płukanie przy zmianie koloru też się liczy. Jeśli anulujesz wydruk, liczy się tylko to, co
zużyto do tej warstwy. Jeśli drukarka nie podaje warstwy, FilMaNH szacuje na podstawie czasu druku.

**Komputer był wyłączony?** FilMaNH nadrabia wydruki przy następnym uruchomieniu, także po uśpieniu komputera. O to,
czego nie da się ustalić na pewno, pyta cię i wystarczy jedno kliknięcie.

**Nie odliczono?** Jeśli wydruk nie miał szpuli albo nie wiadomo, jak się skończył, u góry każdej strony widać
czerwony baner **Nie odliczono**, dopóki tego nie wyjaśnisz. Dostajesz też powiadomienie.

**Ważenie daje dokładność.** Z twoich ważeń FilMaNH uczy się, jak bardzo prawdziwe zużycie różni się od obliczonego.
Od drugiego ważenia uwzględnia to dla każdego filamentu. Jeśli przed masą stoi **ok.**, jest ona szacowana.

Dwa szczególne przypadki dla dociekliwych:

- **Drukarka po ponownym uruchomieniu jest nieosiągalna:** wtedy FilMaNH liczy z początku wydruku i planowanego czasu.
  Jeśli koniec dawno minął, odlicza wydruk. Gdy drukarka później zgłosi coś innego, poprawia odliczenie.
- **Dwa filamenty z pliku w tym samym gnieździe:** drukarka pomija zmianę razem z płukaniem, więc FilMaNH też jej nie
  odlicza. Wieża czyszcząca i tak jest drukowana i się liczy.

## 4. Przegląd

![Przegląd](images/01-uebersicht.png)

Tu od razu widzisz, co się właśnie dzieje i co na ciebie czeka.

**Drukarki:** to, co się drukuje, jest duże u góry, z postępem, pozostałym czasem, godziną zakończenia i szacowanym
kosztem. Jeśli coś się nie zgadza, widać to tuż pod spodem: niewłaściwy materiał, inny kolor albo szpula, której nie
wystarczy. Pierścienie to twoje szpule w AMS, każda w swoim kolorze. Pierścień z przerywaną linią oznacza, że filament
jest w środku, ale FilMaNH nie wie, z której szpuli. Kliknij drukarkę, aby ją otworzyć. Lampka włącza światło, a
kamera pokazuje [podgląd na żywo](#podgląd-na-żywo).

**Czy się udał?** FilMaNH pyta o to po każdym ukończonym wydruku. Więcej w sekcji [Szczegóły
wydruku](#szczegóły-wydruku).

**Liczby w skrócie** i **Ostatnio drukowane** prowadzą jednym kliknięciem do szpul, statystyk i historii.

**Do zrobienia** zbiera wszystko, co wymaga twojej uwagi, najpilniejsze na górze. Każda pozycja ma od razu swój
przycisk:

- wydruki, które nie są odliczone lub mają [koniec nieznany](#koniec-nieznany)
- gniazda, w których jest coś innego, niż zapisano ([porównanie z drukarką](#porównanie-z-drukarką))
- szpule, które warto wysuszyć, prawie puste lub bez ceny
- szpule Bambu, których wskazanie RFID różni się od obliczonej reszty o 15 punktów procentowych lub więcej
- [konserwacja](#konserwacja) do wykonania
- w sprzedaży: zgłoszenia podatkowe, faktury zakupu do zapłaty, wezwania do zapłaty, terminy dostawy z najbliższych 7
  dni, faktury cykliczne i przypomnienia

### Dostosuj przegląd

![Dostosuj przegląd](images/01b-anpassen.png)

Przegląd należy do ciebie. Kliknij stronę prawym przyciskiem myszy i wybierz **Dostosuj przegląd** albo użyj przycisku
na samym dole.

- **Przesuwanie:** przeciągnij kartę w nowe miejsce, także do drugiej kolumny. Klawiaturą: zaznacz kartę, potem użyj
  strzałek.
- **Ukrywanie:** kliknij minus albo przeciągnij kartę w dół na pasek.
- **Dodawanie:** kliknij kartę na pasku. Czekają tam też **Plan druku**, **Chcę wydrukować**, **Prawie pusta**,
  **Koszty miesięcznie** i **Nieopłacone faktury**. Karty, które nie mają teraz nic do pokazania, pojawią się dopiero,
  gdy coś będzie.
- **Porządek na pasku bocznym:** minus obok strony ją ukrywa. Jej dane zostają. **Przegląd** i **Ustawienia** są
  zawsze widoczne.

**Gotowe** kończy dostosowywanie, **Resetuj** przywraca pierwotny układ. Dotyczy on tylko tego komputera.

### Gra

![Gra](images/90-spiel.png)

Wydruk potrwa jeszcze cztery godziny? Na pasku bocznym w sekcji **Dla rozrywki** czeka gra: Lola, Mandy i Rico
dostarczają filament do drukarki i bronią wydruku przed kłębkami kurzu, ćmami i spaghetti. Ma 18 poziomów w trzech
warsztatach i jest jeszcze w wersji alfa.

| Klawisz | Co się dzieje |
|---|---|
| **Strzałki** lub **WASD** | chodzenie, pchanie szpul |
| **Spacja** | skok, a jeszcze raz w powietrzu salto |
| **X** | chwytanie, majsterkowanie, strzelanie |
| **1**, **2**, **3** | zmiana postaci |
| **Esc**, **M** | pauza, wyłączenie dźwięku |

Działa też kontroler do gier. Na każdym poziomie są trzy gwiazdki: za cel, za cztery z pięciu resztek filamentu i za
prezent. Przy **Stole warsztatowym** w pokoju wyboru poziomu wymieniasz resztki filamentu na ulepszenia.

W ramkach wiszą twoje ostatnie wydruki. Gra niczego nie zmienia w szpulach, historii ani drukarkach. Jeśli jej nie
potrzebujesz, ukryj ją w [Dostosuj przegląd](#dostosuj-przegląd).

## 5. Szpule

![Szpule](images/05-spulen.png)

Twój regał z filamentem na ekranie. Szpule wyglądają jak rolki ich producentów, a nawój pokazuje, ile filamentu
jeszcze zostało. Kliknij którąś, a po prawej zobaczysz o niej wszystko.

U góry szukasz i filtrujesz. **Pełna** oznacza przy tym, że z tej szpuli nic jeszcze nie wydrukowano. Obok po prawej
przełączasz widok **Siatka** lub **Lista** oraz dwa rodzaje rolek: **Oryginalna** pokazuje je tak jak u producenta, a
**Przezroczysta** wszystkie jako przezroczyste. Dzięki temu także przy tekturowych rolkach widać, ile jeszcze zostało.

Ikona drukarki u góry drukuje etykiety dla wszystkich szpul, które właśnie widzisz. Jeśli nowe szpule nie mają jeszcze
etykiety, pojawia się przycisk **Brakujące etykiety**, który drukuje dokładnie te.

**Zmiana kilku naraz:** Kliknij znacznik u góry, a potem szpule; z klawiszem Shift całe rzędy. Na pasku u dołu zmienisz
lokalizację, wydrukujesz etykiety, oznaczysz je jako wysuszone albo zarchiwizujesz. Sklep, data zakupu i cena są pod
**Więcej …**.

**Z listy:** **Importuj …** w menu **…** u góry wczytuje plik CSV: własną listę z programu Excel lub Numbers (zapisz ją
tam jako CSV) albo eksport ze Spoolman lub Bambuddy. FilMaNH rozpoznaje kolumny po nagłówkach, a w **Kolumny**
przypiszesz je samodzielnie. Potrzebny jest tylko filament albo materiał. Jeśli katalog go zna, uzupełni kod koloru,
gęstość i masę pustej szpuli. Podgląd pokazuje wynik. To, co już masz, jest pomijane, chyba że to zaznaczysz. Istniejące
szpule się nie zmieniają. **Eksportuj jako CSV …** zapisuje szpule, które właśnie widzisz.

### Nowa szpula

![Nowa szpula](images/04-neue-spule.png)

Wpisz w pole wyszukiwania to, co jest napisane na rolce, np. „sunlu petg biały”. U góry pojawią się filamenty, które
już masz w magazynie, a pod nimi **Katalog** z ponad 7000 rodzajów. Wybór uzupełnia kolor, masę netto i masę pustej
szpuli. Są tam też twoje własne profile filamentów z Bambu Studio i OrcaSlicer. Jeśli twojego nie ma nigdzie, kliknij
**Bez katalogu** i wpisz go samodzielnie.

Cała reszta jest nieobowiązkowa:

- **Cena:** dzięki niej FilMaNH zna koszty twoich wydruków.
- **Ilość:** przy 3 powstaną trzy szpule, każda z własnym numerem.
- **Pozostało teraz:** dla napoczętych szpul. Puste pole oznacza pełną szpulę.
- **Pusta szpula:** masa pustej szpuli z katalogu. Jeśli się nie zgadza, wpisz właściwą. FilMaNH zapamięta ją dla
  każdej nowej szpuli tego filamentu, także w innych kolorach. Istniejące szpule zostają bez zmian.
- **Numer:** bez wpisu szpula dostaje kolejny numer, którego jeszcze nigdy nie było. Jeśli masz własny system, wpisz
  numer samodzielnie. Numery pustych, zarchiwizowanych szpul możesz nadać ponownie. Przy kilku szpulach wpis dotyczy
  pierwszej, a pozostałe dostają następne wolne numery.

Jeśli do komputera jest podłączona waga, przycisk obok pola pobiera z niej masę. Przy **Pozostało teraz** FilMaNH od
razu odejmuje masę pustej szpuli.

![Wybór koloru](images/04c-farbe.png)

Bez katalogu wybierasz **Kolor** spośród ponad 80 kolorów filamentu, od **Matowy** przez **Jedwabisty** po **Galaxy**,
albo mieszasz go samodzielnie. **+** dodaje do ośmiu kolorów dla filamentu gradientowego.

**Jeszcze szybciej: kod kreskowy lub link do sklepu.** Jedno i drugie wpisujesz w pole wyszukiwania.

- **EAN:** zeskanuj lub wpisz kod kreskowy z rolki albo pudełka. Za pierwszym razem wybierasz do niego filament. Potem
  FilMaNH już go zna i uzupełnia też cenę i sklep z ostatniego razu.
- **Link do sklepu:** FilMaNH odczytuje nazwę, cenę i sklep ze strony produktu i proponuje pasujące filamenty. Nie
  działa to w każdym sklepie, bo niektóre nie udostępniają tych danych.

![Link do sklepu](images/04b-shop-link.png)

Po utworzeniu szpuli możesz od razu wydrukować jej etykietę. Szpul Bambu z RFID w ogóle nie musisz tworzyć, wystarczy
je włożyć.

### Szczegóły szpuli

![Szpula](images/06-spule.png)

Po prawej widać pozostałą ilość, miejsce, cenę i historię z każdym odliczeniem. Kliknięcie miejsca je zmienia, a
**Więcej** pokazuje pozostałe dane.

**Coś odliczono źle?** Kliknij wpis w historii. Ważenia i korekty cofniesz tam przyciskiem **Cofnij**, a wydruki w
samym wydruku przyciskiem **Cofnij odliczenie**.

**Zużyj resztki** pojawia się, gdy szpula jest prawie pusta lub ma poniżej 30%. Pokazuje jednokolorowe modele z tego
samego materiału, które już drukowano i na które reszta jeszcze wystarczy.

![Menu szpuli](images/07-spule-mehr.png)

W menu **…** są pozostałe akcje. Kilka z nich działa szerzej, niż mogłoby się wydawać:

- **Edytuj:** producent, produkt, materiał i kolor dotyczą wszystkich szpul tego filamentu, tak samo **Ocena** w
  gwiazdkach. Cena, lokalizacja i numer dotyczą tylko tej jednej. Jeśli zmienisz numer, szpula potrzebuje nowej
  etykiety i znów jest w **Brakujące etykiety**.
- **Dodaj zdjęcie:** pokazuje prawdziwy kolor, również przy wszystkich szpulach tego filamentu.
- **Archiwizuj:** dla pustych szpul. Historia i koszty zostają. **Przywróć** sprowadza szpulę z powrotem. Jeśli jej
  numer ma już inna szpula, dostanie nowy.
- **Usuń** kasuje szpulę na stałe, na przykład utworzoną przez pomyłkę. Działa to tylko, dopóki nie odliczono z niej
  żadnego wydruku z historii.

**Cena wpisana dopiero później?** Wtedy FilMaNH przelicza koszty już odliczonych wydruków. Jeśli zmienisz istniejącą
cenę, koszty zostają, chyba że zaznaczysz **Przelicz koszty wcześniejszych wydruków według nowej ceny**.

### Ważenie

![Ważenie](images/08-wiegen.png)

Zważ filament razem ze szpulą i wpisz masę. FilMaNH odejmuje masę pustej szpuli i zapisuje resztę. Jeśli wyraźnie
różni się ona od obliczeń, dowiesz się o tym. Może wtedy brakuje jakiegoś wydruku albo masa pustej szpuli się nie
zgadza.

Jeśli masa pustej szpuli nie jest znana, wpisz ją najpierw w **Edytuj** w polu **Pusta szpula**. Jeśli poprawisz ją
później, FilMaNH przeliczy wszystko od ostatniego ważenia.

**Z wagą USB** (np. Dymo M5) masa sama pojawia się w polu. **Zastosuj** działa, gdy tylko waga się uspokoi. Mimo to
możesz wpisać wartość ręcznie. Niczego nie trzeba konfigurować i nie ma znaczenia, czy waga pokazuje gramy, czy uncje.
Wagi Dymo wyłączają się po 3 minutach, wtedy wystarczy nacisnąć ich przycisk. W systemie Windows nie sprawdzono tego
jeszcze z prawdziwą wagą.

**Bez wagi** ustawisz resztę bezpośrednio przez **Popraw pozostałą ilość** w menu **…**.

### Etykiety

![Etykiety](images/09-etiketten.png)

Na etykiecie są numer, kolor, producent i produkt, a do tego kod QR. Po jego zeskanowaniu otwiera się szpula.
**Otwarto** przy nowych szpulach zostaje puste, do wpisania ręcznie. W sekcji **Na etykiecie** dodasz więcej, na
przykład temperaturę druku, lokalizację lub aktualną wartość **Pozostało**.

W polu **Drukuj przez** wybierasz drukarkę:

- **Brother QL przez USB** (na Macu, np. QL-570): FilMaNH drukuje bez sterownika i rozpoznaje włożoną rolkę. Jeśli
  format do niej nie pasuje, mówi o tym, zamiast źle wydrukować.
- **Każda inna drukarka**, którą zna twój komputer: zarówno drukarki etykiet Brother, Dymo, Niimbot, Phomemo, Zebra
  czy Rollo, jak i drukarka biurowa z arkuszami etykiet.
- **Systemowe okno drukowania …** przydaje się na przykład do zapisania pliku PDF. Zostaw w nim skalę 100%.

![Arkusze etykiet](images/09b-etiketten-bogen.png)

W polu **Szablon** znajdziesz rolki etykiet i arkusze firm Avery Zweckform, Herma i Avery (US Letter) z numerami
katalogowymi. Jeśli żaden nie pasuje, utwórz własny przez **Własny rozmiar …**. Jeśli arkusz jest już zaczęty,
**Zacznij od etykiety** pozwala go wykorzystać do końca. Przed pierwszym arkuszem warto zrobić próbę na zwykłym
papierze z opcją **Drukuj ramki**. Podgląd pokazuje dokładnie to, co wyjdzie z drukarki.

**Naklejki NFC:** dzięki nim wystarczy przyłożyć telefon do szpuli. Zapiszesz je w aplikacjach na telefon i na stacji
z czytnikiem NFC. Dla innych aplikacji NFC **Naklejka NFC** w menu **…** pokazuje zawartość jako kod QR w otwartym
formacie OpenSpool. **Pokaż od razu po dodaniu** otwiera to okno po każdej nowej szpuli.

Szpule z fabrycznym chipem w otwartym formacie OpenPrintTag, np. Prusament, dodasz telefonem: przyłóż go do chipa i
stuknij **Utwórz nową szpulę**.

### Wilgotność

Otwarty filament chłonie wilgoć. FilMaNH przypomina o suszeniu:

| Materiał | Przypomnienie po |
|---|---|
| PETG, PCTG, PET | 30 dniach |
| TPU, TPE | 14 dniach |
| PA, PPA, PC, PVA, BVOH | 7 dniach |

Czas liczy się od otwarcia lub ostatniego suszenia. Jeśli szpula jest w AMS o wilgotności poniżej 20%, przypomnienia
nie ma. **Wysuszono** liczy czas od nowa.

## 6. Drukarki

![Drukarka](images/10-drucker.png)

Każda drukarka ma własną stronę, którą otwierasz na pasku bocznym. Gdy drukuje, widzisz, jak część rośnie w 3D w
kolorach twoich szpul. Warstwa, która właśnie powstaje, żarzy się. Reszta unosi się nad nią jako niebieski hologram.
Jeśli wydruk skończy się, gdy na niego patrzysz, zbuduje się jeszcze raz w przyspieszonym tempie.

Kamera sama okrąża model i co jakiś czas podlatuje do dyszy. Przeciąganie obraca model, kółko myszy przybliża, a
podwójne kliknięcie przywraca widok. Jeśli komputer jest na to za wolny, FilMaNH pokazuje prostszy widok.

Poniżej są filamenty wydruku ze swoimi szpulami. Jeśli w środku jest inna, kliknij ją i wybierz właściwą.

![Temperatura](images/10e-temperatur.png)

**Temperatura** pokazuje dyszę, stół i komorę od początku wydruku, w H2D i H2C obie dysze. Najedź myszą na krzywą, a
zobaczysz wartość i godzinę. Czego drukarka nie podaje, tego nie ma. Po wydruku widok zostaje, dopóki wszystko nie
ostygnie.

**Pozostały czas zwykle zgadza się lepiej niż na drukarce.** FilMaNH uczy się z twoich wydruków, ile trwa
przygotowanie, a od 10% zauważa, czy idzie szybciej, czy wolniej, niż przewidywano. Wtedy obok widać **dostosowano**.
Najedź na to myszą, a zobaczysz czas podawany przez drukarkę. Dla każdej drukarki zaczyna się to po trzech wydrukach i
tylko wtedy, gdy wynik jest tam faktycznie dokładniejszy.

**Na starcie FilMaNH sprawdza wydruk** i ostrzega cię przed:

- **Niewłaściwym materiałem lub innym kolorem** niż w pliku druku. **Przypisz szpulę** poprawia gniazdo, **Ignoruj**
  ukrywa komunikat dla tego wydruku.
- **Szpulą, której nie wystarczy.** Dowiesz się, o której godzinie się skończy i czy w AMS jest szpula zapasowa.
- **Ściernym filamentem na miękkiej dyszy.** Włókno węglowe, włókno szklane i glow ścierają stal nierdzewną i mosiądz,
  lepsza jest dysza hartowana.

![AMS](images/11-drucker-ams.png)

Niżej widzisz drukarkę i AMS z twoimi szpulami w środku, a do tego wilgotność, temperaturę i trwające suszenie.
Kliknij gniazdo, aby [przypisać szpulę](#przypisywanie-szpuli), albo przeciągnij ją tam z listy **Szpule na półce**.
Dalej są przebieg wilgotności z ostatnich 7 dni, szpula zewnętrzna, [konserwacja](#konserwacja) i ostatnie wydruki.

**Brak połączenia?** FilMaNH sam sprawdza przyczynę i u góry strony podpowiada, co pomoże: drukarka wyłączona,
niewłaściwa sieć, błędny kod dostępu albo zablokowane pliki druku. Nowy kod wpiszesz od razu w tym miejscu.

Niektóre drukarki mają swoje szczególne cechy:

- **H2D i H2C** mają dwa zewnętrzne uchwyty, lewy i prawy. Pusty nie jest pokazywany.
- **H3C:** AMS 3H pokazuje dziewięć gniazd, a zewnętrzne wejścia nazywają się od **zewnętrzna 1** do **zewnętrzna 9**.
- **P3C** z AMS 3P (siedem gniazd) jest obsługiwana, ale nie sprawdzono jej jeszcze na prawdziwym urządzeniu.
- **Dysze o różnych rozmiarach:** rozmiar jest podany przy gnieździe, np. „7 · ⌀ 0,6”. Na H3C nie sprawdzono tego
  jeszcze z mieszanymi dyszami.

### Podgląd na żywo

![Na żywo](images/10c-live.png)

**Na żywo** w prawym górnym rogu pokazuje to, co widzi kamera. X1, H2D, H2S, H2C i P2S przesyłają wideo, a A1, A1
mini, P1P i P1S pojedyncze obrazy. Do wideo w drukarce musi być włączone **LAN Mode Liveview**. Fabrycznie jest często
wyłączone, wtedy FilMaNH ci o tym powie.

Kliknięcie obrazu odłącza go: działa wtedy dalej w osobnym małym oknie, a ty robisz coś innego. Przeciągnij je, gdzie
chcesz. Kliknięcie w środku otwiera menu z **Zawsze na wierzchu** i **Zamknij**. Na dole okna są pozostały czas,
warstwa i czas do następnej zmiany koloru, a każdą z tych informacji można wyłączyć osobno. **Wróć do programu**
przenosi obraz z powrotem.

### Kamery

![Kamery](images/10f-kameras.png)

**Kamery** na pasku bocznym pokazują wszystkie drukarki naraz. Kliknięcie obrazu otwiera drukarkę, **Pełny ekran**
wypełnia cały ekran. Pozycja pojawia się od dwóch kamer; wcześniej otworzysz stronę w Ustawienia › **Drukarki**. Kamery
działają tylko wtedy, gdy na nie patrzysz.

Przyciskiem **+** dodasz własną kamerę sieciową. Jej adres jest w instrukcji lub aplikacji kamery: \`rtsp://\` dla wideo
(H.264), \`http://\` dla obrazów (MJPEG lub JPEG). Nie sprawdzono tego jeszcze z prawdziwą kamerą.

### Światło i pamięć

**Światło** włącza i wyłącza oświetlenie wnętrza, o ile drukarka je ma.

**Pamięć** pokazuje, co jest na karcie pamięci lub w drukarce: nagrania z kamery, timelapse i pliki druku. Przez
**Usuń …** zwolnisz miejsce, usuwając całą kategorię lub pojedyncze pliki. FilMaNH najpierw pyta i usuwa tylko wtedy,
gdy drukarka jest połączona i nie drukuje. Plików systemowych i dzienników nigdy nie rusza. Timelapse twoich wydruków
najpierw zapisuje na komputerze, a pliki druku również, jeśli włączono **Przechowuj pliki druku**. Po osiągnięciu
limitu miejsca usuwa bez zapisywania. **zapisane w FilMaNH** oznacza, że plik jest już u ciebie.

Niczym innym w drukarce FilMaNH nie steruje, tylko w niektórych markach włącza kamerę na potrzeby podglądu na żywo.
Nie uruchamia wydruków i nie zmienia temperatur.

### Snapmaker U1

![Snapmaker U1](images/10d-u1.png)

U1 działa z oryginalnym firmware i z firmware Extended. FilMaNH znajduje ją w sieci, a jeśli nie, pomoże jej adres IP.
Kodu dostępu nie potrzebuje. Tylko gdy w firmware Extended włączono „Require Login”, FilMaNH pyta o **Klucz API**.
Połączenie idzie przez port 80 lub 7125.

- **Głowice:** cztery głowice nazywają się od **T1** do **T4**, każda ma swoją szpulę. Szpule Snapmaker z chipem
  FilMaNH tworzy sam po włożeniu.
- **Odliczanie:** każdy filament jest odliczany ze szpuli w tej głowicy, która go wydrukowała. Jeśli U1 kontynuuje
  inną głowicą, bo szpula się skończyła (Auto-Refill), FilMaNH dzieli zużycie między obie.
- **Wydruki z czasu, gdy FilMaNH był wyłączony,** pobiera z historii wydruków U1. Ukończone są odliczane, anulowane
  mają [koniec nieznany](#koniec-nieznany).
- **Na żywo:** z firmware Extended płynnie, 25 klatek na sekundę, a z oryginalnym mniej więcej jeden obraz na sekundę.
- **Timelapse** z U1 FilMaNH nie pobiera.

**Ze Spoolmanem:** jeśli twoja U1 zgłasza swoje szpule do Spoolmana (firmware Extended), FilMaNH przejmuje je dla
każdej głowicy. Szpule, których jeszcze nie zna, tworzy sam. Jeśli FilMaNH też jest połączony z tym samym Spoolmanem,
zużycie i tak liczy się tylko raz. Naklejki NFC, które przypiszesz w FilMaNH, są wtedy także w Spoolmanie, gdzie szuka
ich firmware Extended. Jak skonfigurować połączenie, przeczytasz w sekcji [Spoolman](#spoolman).

### Inne drukarki (eksperymentalne)

FilMaNH odczytuje też drukarki Klipper, Creality, Prusa, Anycubic, Elegoo i Flashforge. Te połączenia zbudowano na
podstawie źródeł otwartych projektów i sprawdzono w symulatorze, ale jeszcze nie na prawdziwym urządzeniu. Masz taką
drukarkę? Pomoże nam krótka [informacja zwrotna](https://github.com/NikolausH76/FilMaNH/issues).

**Czego potrzebujesz:**

| Marka | Modele | Włącz na drukarce | FilMaNH pyta o |
|---|---|---|---|
| Klipper | wszystkie z Moonrakerem, np. Qidi, Sovol, Voron, Elegoo Neptune 4 | nic | klucz API, jeśli wymagane jest logowanie |
| Creality | rodziny K1 i K2, Hi, Ender-3 V3, K3 | nic | nic |
| Prusa | MK3.5, MK3.9, MK4/MK4S, MINI, XL, CORE One | nic | hasło z **Ustawienia › Sieć › PrusaLink** |
| Anycubic | Kobra 3, Kobra 4, Kobra S1, Kobra X | **Tryb LAN** | nic |
| Elegoo | Centauri Carbon | nic | nic |
| Elegoo | Centauri Carbon 2 | **Tryb LAN** | kod dostępu, jeśli go ustawiono |
| Flashforge | Adventurer 5M i 5M Pro, AD5X, Creator 5 i 5 Pro, Guider 4 | zwykle **Tryb LAN** | kod dostępu („Check Code”, 8 znaków) |

**Uwaga na tryb LAN:** dopóki jest włączony, nie działają aplikacja producenta ani drukowanie przez jego chmurę. Z
nowszym firmware Anycubic usuwa też wtedy drukarkę z twojego konta i nie wraca ona po wyłączeniu trybu. Znajdziesz go
na drukarce w **Ustawienia › Sieć › Tryb LAN**, a we Flashforge w ustawieniach sieci. Tam jest też Check Code.

**Co dostajesz** (bez systemu wielomateriałowego miejsce nazywa się **zewnętrzna**):

| Marka | Miejsca | Zużycie | Światło | Na żywo |
|---|---|---|---|---|
| Klipper | **Głowice**, **MMU** (Happy Hare), **AFC**, **QIDI Box** | z pliku druku | jeśli wyjście ma nazwę światła, np. \`caselight\` | pierwsza kamera w Moonrakerze |
| Creality | CFS z **A** do **D** | z listy plików drukarki | jeśli drukarka je zgłasza | tylko starszy firmware, pojedyncze obrazy |
| Prusa | **MMU**, w XL **Głowice** | z pliku druku | nie | nie |
| Anycubic | **ACE** ze **Slot 1** do **4** | z drukarki, często dopiero po zakończeniu | tylko Kobra S1 | tak, po kilku sekundach |
| Elegoo | **Canvas** ze **Slot 1** do **4** | krótko po zakończeniu | tak | tak |
| Flashforge | AD5X: **IFS** ze **Slot 1** do **4**, Creator 5: **Głowice** | z drukarki | 5M Pro i Creator 5 | jeśli jest kamera |

Warto wiedzieć:

- **Anulowane wydruki** FilMaNH szacuje, jeśli drukarka nie podaje warstwy: w Creality i Flashforge według postępu, w
  Prusie według czasu druku.
- **Ręcznie wpisujesz** zużycie w Elegoo dla plików z pendrive’a, a w Creator 5, gdy w grę wchodzi więcej niż jedna
  szpula. Podaje on tylko sumę.
- **Jeśli FilMaNH był wyłączony,** wydruki z Klippera, Creality i Elegoo pobiera później z historii drukarki. Prusa,
  Anycubic i Flashforge jej nie prowadzą. Wydruk anulowany na Centauri Carbon 2 ma potem [koniec
  nieznany](#koniec-nieznany).
- **Kamera:** jeśli w Anycubic, Elegoo lub Flashforge jest wyłączona, FilMaNH włącza ją na czas podglądu na żywo, a
  potem wyłącza. Anycubic zapala przy tym swoje światło. Jeśli w Elegoo nie ma obrazu, zamknij inne programy, które go
  pokazują. Drukarka dopuszcza tylko niewielu widzów.
- **Pamięć** pokazuje i usuwa pliki druku we wszystkich poza Flashforge, nigdy podczas druku.
- **Spoolman** na drukarce Klipper działa tak jak przy [U1](#snapmaker-u1).
- Kobra 2 i starsze drukarki Anycubic nie działają.

### Przypisywanie szpuli

![Przypisz szpulę](images/12-zuordnen.png)

Kliknij gniazdo, a FilMaNH zapyta: **Która szpula jest w tym gnieździe?** Pasujące szpule są u góry, potem wolne, a na
końcu te z innych gniazd. Jeśli wybierzesz szpulę z innego gniazda, zostanie przeniesiona tutaj. **Gniazdo jest
puste** usuwa przypisanie.

Jeśli FilMaNH nie zna jeszcze szpuli, **Nowa szpula …** tworzy ją i od razu przypisuje. Działa to także, gdy wydruk
już trwa.

### Porównanie z drukarką

![Porównanie](images/11b-abgleich.png)

Drukarki Bambu zgłaszają, co jest ustawione w ich gniazdach. Jeśli nie pasuje to do twoich szpul, FilMaNH pyta.
Przyciski są już odpowiedziami:

- **Która szpula jest w środku?** Materiał, kolor lub chip RFID są inne niż w przypisanej szpuli albo żadnej jeszcze
  nie przypisano. Kliknij **Jest #…** albo znajdź właściwą przez **Inna szpula …**.
- **… jest puste. Wyjęto …?** Drukarka nie widzi już filamentu. **Tak, wyjęta** usuwa przypisanie, **Nadal jest w
  środku** je zachowuje, np. gdy tylko wycofano filament.

Przy szpulach bez chipa Bambu drukarka nie widzi koloru. Zgłasza wtedy tylko to, co ustawiono na drukarce lub w
slicerze. Twoja odpowiedź obowiązuje, dopóki drukarka nie zgłosi czegoś nowego.

### Konserwacja

![Konserwacja](images/10b-wartung.png)

Na stronie drukarki jest jej plan konserwacji. FilMaNH liczy godziny druku i przypomina, gdy przychodzi pora na jakieś
zadanie. Na początek proponuje to, co pasuje do modelu:

| Zadanie | Interwał |
|---|---|
| Sprawdź dyszę, wyczyść hotend | co 200 godzin druku |
| Wyczyść i nasmaruj prowadnice, nasmaruj śruby osi Z | co 3 miesiące |
| Sprawdź naprężenie pasków | co 6 miesięcy |
| Wyczyść pręty węglowe (X1 i P1) | co 30 dni |
| Sprawdź filtr powietrza (drukarki zamknięte) | co 6 miesięcy |

**Wykonano** zaczyna liczenie od nowa. **Zmień** pozwala dostosować lub usunąć zadanie, a **Dodaj zadanie** tworzy
własne.

## 7. Sprawdź plik druku

![Sprawdź plik druku](images/13-druckdatei.png)

Czy filamentu wystarczy? Sprawdzisz to przed drukowaniem: wyeksportuj pociętą płytę w Bambu Studio lub OrcaSlicer jako
\`.gcode.3mf\` i upuść plik na okno FilMaNH. Możesz też kliknąć **Sprawdź plik druku**.

FilMaNH pokazuje, które szpule wystarczą, ile mniej więcej będzie kosztował wydruk i jak długo potrwa. Jeśli wydruki
na tej drukarce trwają zwykle inaczej, niż podaje slicer, oczekiwany czas stoi przed jego wartością.

Jeśli widzisz **wystarczą razem**, żadna szpula nie wystarczy sama, ale dwie takie same jedna po drugiej już tak.
Jeśli plik ma kilka płyt, wybierasz je u góry. **Cena sprzedaży** oblicza, ile możesz wziąć za tę część, zobacz
[Projekty](#10-projekty). **Zaplanuj …** dodaje wydruk do planu druku.

## 8. Plan druku

![Plan druku](images/57-druckplan.png)

Plan druku rozdziela wydruki na drukarki i mówi, co jest następne. FilMaNH tylko planuje. Drukowanie uruchamiasz jak
dotąd w slicerze lub na drukarce.

**Planowanie wydruku:** przeciągnij pocięty plik (\`.gcode.3mf\`) na stronę lub kliknij **Zaplanuj wydruk …**.

![Zaplanuj wydruk](images/58-einplanen.png)

Powiedz FilMaNH, ile razy, na kiedy i do którego zlecenia ma powstać wydruk oraz czy **może drukować w nocy**. Od razu
widzisz, na której drukarce i kiedy przyjdzie jego kolej, czy będzie gotowy na czas i czy filamentu wystarczy. Jeśli
nie masz jeszcze pliku, **Tylko zanotuj** zapisuje wydruk pod samą nazwą.

**Na stronie** znajdziesz:

- **Następne:** następny wydruk dla każdej drukarki i informację, czy jego filament jest już włożony. **Otwórz**
  otwiera go w slicerze.
- **Oś czasu:** jeden wiersz na drukarkę. Przeciągnij wydruk w inne miejsce lub na inną pasującą drukarkę. Zostanie
  tam, dopóki nie klikniesz go prawym przyciskiem i nie wybierzesz **Zaplanuj automatycznie**. **Lista** pokazuje to
  samo według dni.
- **Filament do planu:** ile potrzebują razem wszystkie wydruki i czy tyle wystarczy.
- **Jeszcze niezaplanowane:** wszystko, co zanotowano. **Wybierz plik …** dodaje plik druku, a **Zaplanuj** wyznacza
  termin.

Kliknięcie wydruku prawym przyciskiem daje wszystko inne, np. **Edytuj …**, **Oznacz jako wydrukowane** i **Usuń z
planu**.

**Jak wydruki są rozdzielane:** plik trafia tylko na drukarki modelu, dla którego został pocięty. Wydruki z terminem
mają pierwszeństwo. W godzinach ciszy żaden się nie zaczyna, ale długi może w nich trwać. Potem liczy się, czyj
filament jest już włożony i gdzie drukarka będzie najkrócej stała. Jeśli coś się opóźni, FilMaNH liczy od nowa.
Godziny ciszy i czas na zmianę ustawisz w [Ustawienia › Drukarki](#drukarki).

**Odznacza się samo:** gdy uruchomisz zaplanowany wydruk, FilMaNH go rozpozna i usunie z planu, gdy tylko będzie
gotowy. Jeśli wydruk zostanie przerwany, zaplanuje go od nowa. Powiadomienie na koniec wydruku od razu podaje
następny.

## 9. Historia

![Historia](images/14-verlauf.png)

Wszystkie wydruki, dzień po dniu, ze zużyciem i kosztem. Kliknij obraz, aby zobaczyć wydruk w 3D, albo wiersz, aby
zobaczyć wszystkie szczegóły. U góry filtrujesz według okresu, wyniku, drukarki i materiału. **CSV** eksportuje listę
do Excela i podobnych programów.

**Usuwanie:** zaznacz wydruki, potem kliknij **Usuń** i **Tak, usuń**. Plik druku, zdjęcia i timelapse też znikają.
Zużycie pozostaje odliczone ze szpul.

### Szczegóły wydruku

![Wydruk](images/15-druck.png)

**Obrazy.** Duże zdjęcie to ostatnia klatka timelapse. Przy wysyłaniu wydruku musi być do tego włączony **Timelapse**.
Drukarki takie jak P2S nagrywają też bez timelapse, wtedy FilMaNH bierze ostatnią klatkę z tego nagrania. Własne
zdjęcia przeciągasz do okna lub dodajesz przyciskiem **+**. **3D** pokazuje model w kolorach twoich szpul.

**Timelapse.** Możesz go odtworzyć i zachować przez **Zapisz …**, na Macu od razu w formacie, który odtwarza
QuickTime. Jeśli jeszcze go nie ma, **Znajdź timelapse** pobiera go z drukarki.

**Filament i koszty.** Dla każdej szpuli widzisz ilość, odpad z płukania i koszt z podziałem na materiał, prąd i
maszynę. **Brak ceny** oznacza, że któraś szpula nie ma ceny. Link obok do niej prowadzi.

**Czy się udał?** FilMaNH pyta o to po każdym ukończonym wydruku: w przeglądzie, na stronie drukarki i w telefonie.
**Odpad** liczy go w statystykach jako nieudany, bez odpowiedzi uchodzi za dobry. Pytanie znika z następnym wydrukiem,
najpóźniej po jednym dniu. Możesz je wyłączyć w sekcji [Śledzenie](#śledzenie).

**Co jeszcze możesz zrobić:**

- **Otwórz w slicerze** otwiera przechowany plik druku. Jeśli model pochodzi z MakerWorld, przycisk **MakerWorld**
  prowadzi tam.
- **Projekt** przypisuje wydruk do [projektu](#10-projekty), a **Cena sprzedaży** oblicza dla niego cenę.
- **Oznacz jako odpad** (menu **…**): część nie nadaje się do użytku i liczy się w statystykach jako nieudany wydruk.
- **Cofnij odliczenie** (menu **…**) zwraca zużycie na szpule. Potem FilMaNH odlicza ponownie dopiero wtedy, gdy
  klikniesz **Odlicz**.

#### Gdy coś się nie zgadza

**Nie odliczono – wybierz szpulę.** FilMaNH nie wie, z której szpuli odliczyć zużycie. Albo w gnieździe nie było
żadnej przypisanej, albo trafiła tam dopiero po wydruku. Wybierz właściwą i kliknij **Odlicz**.

**Odliczono ze złej szpuli.** W menu **…** kliknij **Cofnij odliczenie**, wybierz właściwą szpulę i kliknij
**Odlicz**. Może się to zdarzyć przy starszych drukarkach, takich jak P1S i A1 mini. Tylko na starcie zgłaszają one, z
którego gniazda drukują. Jeśli FilMaNH wtedy jeszcze nie działał, bierze przypisaną szpulę z tym samym materiałem i
kolorem.

**Plik druku niedostępny.** Przez **Wprowadź zużycie …** wpisujesz szpulę i gramy samodzielnie. Nie trzeba czekać:
przycisk jest dostępny od razu, gdy FilMaNH jeszcze szuka, do 15 minut po wydruku. Przy szpulach Bambu FilMaNH
proponuje ilość ze wskazania RFID, ale jest ona tylko przybliżona. **Znajdź ponownie plik druku** w menu **…** próbuje
jeszcze raz. Jeśli taki sam wydruk już był, FilMaNH bierze dane z tamtego i odlicza samodzielnie. Muszą się zgadzać
nazwa, liczba warstw i czas trwania.

**Pliku druku brakuje za każdym razem.** Być może drukarka nie zapisuje przesłanych plików na pendrivie ani karcie. W
X1, P2S i serii H2 to przełącznik w Bambu Studio: **Urządzenie › Opcje drukowania › Zapisz przesłane pliki w pamięci
zewnętrznej**. Jeśli jest wyłączony, informuje o tym strona drukarki.

**Szpula się skończyła.** Gdy drukarka zgłosi, że szpula jest zużyta, FilMaNH ustawia ją na 0 g i usuwa z gniazda.
Resztę wydruku odlicza z następnej: z zapasowej w AMS albo z tej, którą włożysz i przypiszesz. Jeśli pusta szpula
nadal pokazuje resztę, pomoże **Ustaw pozostałą ilość na 0**.

**Szpulę zmieniono podczas wydruku.** Wtedy filament jest podzielony na odcinki, każda szpula ze swoimi warstwami.
Każdy odcinek jest odliczany osobno.

**Pominięto obiekty.** Mimo to odliczona jest pełna ilość z pliku druku. Wystarczy raz zważyć szpulę i stan znów się
zgadza.

**Wydruk został przerwany.** Powód jest u góry, a wszystkie błędy drukarki w sekcji **Komunikaty drukarki**.

### Koniec nieznany

![Koniec nieznany](images/16-druck-offen.png)

Czasem FilMaNH nie wie, jak skończył się wydruk, na przykład dlatego, że komputer był wyłączony. Wtedy pyta ciebie:
**Wydrukowano** lub **Anulowano …** z podaniem warstwy. Potem zużycie zostaje odliczone. Jeśli znalazł wydruk tylko
jako plik na karcie pamięci, jest też **Nie wydrukowano**.

Aby zdarzało się to rzadko, pozwól FilMaNH działać w tle. Wydruki, które w całości powstały bez FilMaNH, znajduje w
drukarkach Bambu tylko przez kartę pamięci lub pendrive w drukarce. Jeśli nie ma w niej żadnego z nich, informuje o
tym strona drukarki.

## 10. Projekty

![Projekty](images/17a-projekte.png)

Projekt łączy wydruki, które należą do siebie, na przykład wszystkie części lampy. Od razu widzisz filament, czas i
koszty, a do tego dostajesz cenę sprzedaży.

**Nowy projekt** tworzy projekt. Wydruki dodajesz przez **Dodaj wydruki** albo wybierasz projekt w samym wydruku.

![Projekt](images/17b-projekt.png)

**Części kupione** to wszystko, co nie wychodzi z drukarki: taśma LED, śruby, wysyłka. Przez **Dodaj część kupioną**
wpisujesz nazwę, ilość i cenę jednostkową. Zdjęcia części lub paragonu przeciągasz na wiersz. **Koszty łączne** sumują
wydruki i części kupione.

**Cena sprzedaży** powstaje tak:

1. koszty druku, czyli materiał, prąd i maszyna
2. plus twój **Czas pracy** razy stawka godzinowa
3. plus **Dopłata za nieudane wydruki**. Jeśli w projekcie są już nieudane wydruki, ich koszty są wliczone, a dopłata
   odpowiednio maleje.
4. plus **Narzut**, czyli twój zysk

Części kupione dochodzą bez dopłaty za nieudane wydruki. Narzut dostają tylko po zaznaczeniu pola, przy wysyłce możesz
go na przykład pominąć. Stawka godzinowa i wartości domyślne są w [Ustawienia › Koszty](#koszty). Narzut możesz
zmienić w każdym projekcie.

**Co dalej z projektem:** **Oferta** i **Faktura** tworzą szkic z tą ceną, a **Zapisz jako artykuł …** robi z niego
[artykuł](#artykuły). **Drukuj …** daje przegląd na A4, **CSV** eksportuje wydruki.

**Gotowe?** **Zakończ** odkłada projekt na bok, **Otwórz ponownie** go przywraca. **Usuń projekt** usuwa tylko projekt
i jego zdjęcia. Wydruki zostają.

## 11. Modele

![Modele](images/17-modelle.png)

Twój katalog: wszystkie modele do druku z twojego dysku w jednym miejscu, z obrazem. Przy pociętych plikach od razu
widzisz, jak długo trwa wydruk i czy filamentu wystarczy. Jest tu też to, co już wydrukowano.

**Dodawanie modeli:** przeciągnij foldery lub pliki do okna albo kliknij **Dodaj …**. FilMaNH czyta 3MF, STL, STEP i
OBJ. **Pliki zostają tam, gdzie są.** FilMaNH sam niczego tam nie przenosi ani nie usuwa.

- **Użyj podfolderów jako kolekcji** robi z każdego podfolderu kolekcję.
- **Automatycznie dodawaj nowe pliki z folderu** sprawdza przy starcie i co dziesięć minut. Od razu zrobisz to na dole
  przy **Foldery** w menu **…** przez **Przeszukaj teraz**. **Usuń z katalogu** usuwa tam tylko wpis, sam folder
  zostaje.
- Pliki, które są tylko w iCloud lub OneDrive, widać w katalogu, ale nie są pobierane. Ich obraz pojawi się, gdy będą
  na komputerze.

**Szukanie:** filtry takie jak **Ulubione**, **Chcę wydrukować**, **Nigdy nie drukowane** i **Filamentu wystarczy** są
u góry, a nad nimi twoje **Kolekcje**. Klikając model prawym przyciskiem, oznaczysz go, dodasz do kolekcji,
zaplanujesz lub ukryjesz. **Wybierz kilka** robi to dla wielu naraz.

![Model](images/18-modell.png)

**Po otwarciu modelu:** po lewej znajdziesz obraz, tagi, notatkę i pochodzenie, na przykład link do strony, z której
pochodzi. Po prawej są jego wydruki z kosztem i czasem.

- **Drukuj** pokazuje każdy pocięty plik. **Zaplanuj …** dodaje go do [planu druku](#8-plan-druku), a **Otwórz w
  slicerze** go otwiera. Niepocięte pliki nie mają jeszcze czasu druku ani kosztu.
- **Pliki** przyjmują kolejne pliki, np. projekt ze slicera. Dołączone FilMaNH zapisuje jako kopię. To, co było
  ostatnio otwarte w slicerze, proponuje pod przyciskiem **Dołącz**.
- W menu **…** **Scal z innym modelem** łączy dwie wersje. **Odłącz** usuwa wydruk, który tu nie należy.

Na stacji i w aplikacjach na telefon przeglądasz katalog, oznaczasz modele i je planujesz. Dodawanie i porządkowanie
odbywa się na komputerze.

### Naprawianie uszkodzonych modeli

![Naprawa modelu](images/18b-reparieren.png)

Niektóre modele z internetu mają dziury lub inne błędy. FilMaNH sprawdza pliki STL i 3MF i pokazuje w katalogu, co
przeszkadzałoby w cięciu, np. **Dziury: 3**. Filtr **Uszkodzone** wyświetla je wszystkie. **drobne błędy, nadaje się
do druku** możesz zignorować.

1. Otwórz model i przy pliku kliknij **Napraw …**.
2. Porównaj stan przed i po. Przeciąganie obraca oba widoki, kółko myszy przybliża.
3. **Zapisz** tworzy nowy plik obok oryginału, np. „Rubber duck naprawiony.stl”. Oryginał zostaje bez zmian.

Jeśli brakuje dużo, np. tyłu w skanie 3D, FilMaNH szacuje powierzchnię i pokazuje ją na pomarańczowo. Wtedy dokładnie
obejrzyj wynik.

W projektach 3MF zostają płyty, malowanie i ustawienia. Tylko projekty z PrusaSlicera stają się plikiem STL. Naprawa
odbywa się na twoim komputerze, nic nie jest wysyłane.

### Podwójne modele

![Podwójne modele](images/18c-doppelte.png)

Jeśli ten sam model jest na dysku kilka razy, w katalogu pojawia się filtr **Duplikaty**. Kliknięcie pokazuje, co się
powtarza:

- **Ten sam plik**: zawartość jest dokładnie taka sama. **Przenieś do kosza …** po potwierdzeniu usuwa zbędny plik do
  kosza. Wcześniej FilMaNH jeszcze raz porównuje oba pliki, a jeden zawsze zostaje.
- **Ten sam kształt**: ten sam model jest w katalogu dwa razy, np. jako STL i jako 3MF. **Scal …** robi z nich jeden
  wpis, oba pliki zostają. **Zostaw osobno** ukrywa wskazówkę.

## 12. Statystyki

![Statystyki](images/19-auswertung.png)

Gdzie znika filament i ile kosztuje? U góry wybierasz drukarkę i okres. Gdy w **Koszty miesięcznie** klikniesz
miesiąc, cała strona pokazuje tylko jego. **Wstecz** z niego wychodzi.

- **Wskaźniki** porównują z poprzednim okresem. **Odpad** to wydruki anulowane po pierwszej warstwie lub oznaczone
  przez ciebie jako odpad. **Odpad z płukania** to filament tracony przy zmianie koloru, razem z wieżą czyszczącą.
- **Na co idą pieniądze** dzieli koszty: materiał, odpad z płukania, prąd i maszyna.
- **Wg materiału**, **Wg drukarki**, najdroższe **Modele** i **Odpad z płukania wg modelu** pokazują, gdzie warto
  oszczędzać.

![Kolory i czasy druku](images/19b-auswertung-zeiten.png)

- **Kolory:** to, co drukujesz najczęściej. Im więcej gramów, tym szerzej.
- **Kiedy się drukuje:** godziny druku według dnia tygodnia i godziny, a do tego **Wykorzystanie** każdej drukarki.
- **Powody anulowania:** najczęstsze komunikaty anulowanych wydruków.

![Wilgotność i szacunek](images/19c-auswertung-feuchte.png)

- **Wilgotność i nieudane wydruki:** czy przy wilgotnym filamencie więcej wydruków się nie udaje? Odpowiedź pojawia
  się od 20 wydruków z pomiarem z AMS. Możesz to wyłączyć w Ustawienia › Śledzenie.
- **Szacunek a rzeczywistość:** o ile slicer myli się co do czasu i masy.
- **Magazyn:** ile wart jest twój zapas, których szpul nikt nie ruszał od ponad 6 miesięcy, a które są otwarte od
  ponad 60 dni i nie były suszone. Dotyczy to zawsze dnia dzisiejszego, bez względu na wybrany okres.

Wcześniejsze wydruki przejęte z karty pamięci nie są tu liczone.

## 13. Zakupy

![Zakupy](images/20-einkauf.png)

Aby filament nie skończył się w środku projektu, ustaw dla niego **Minimalny zapas** w szpulach, albo tutaj, albo w
Szpula › Edytuj.

- **Dokup:** filamenty poniżej minimalnego zapasu, ze sklepem i ostatnią ceną. Prawie puste szpule nie liczą się do
  zapasu. **Kupiono** od razu tworzy nową szpulę, a **Kopiuj listę** kopiuje listę, którą zabierzesz ze sobą.
- **Kończą się** pokazuje filamenty, które przy twoim zużyciu z ostatnich 90 dni nie wystarczą już na 4 tygodnie,
  także bez minimalnego zapasu.
- **Prawie puste, bez minimalnego zapasu:** tu od razu go uzupełnisz.

## 14. Sprzedaż

Jeśli sprzedajesz wydruki, tutaj wystawiasz oferty i faktury, pilnujesz płatności i przygotowujesz podatki. Ta część
jest przeznaczona dla firm w Niemczech i Austrii. Każda faktura jest jednocześnie e-fakturą (ZUGFeRD, profil EN
16931), czyli plikiem PDF do czytania z osadzonymi danymi dla programów księgowych.

FilMaNH tworzy dokumenty i przygotowuje liczby. Księgowość i rozliczenia podatkowe pozostają po twojej stronie lub po
stronie twojego biura rachunkowego.

### Pierwsza faktura

1. **Wpisz firmę:** Ustawienia › **Firma**. Razem z nazwą na pasku bocznym pojawia się **Sprzedaż**.
2. **Sprawdź numer:** jeśli dotąd faktury powstawały w innym programie, wpisz w **Numery** następny wolny numer.
3. **Utwórz fakturę:** w **Faktury** kliknij **+**. Wpisz nazwę klienta, potem to, co sprzedajesz, ilość i cenę. Po
   prawej widzisz gotowy PDF.
4. **Wystaw:** od tej chwili faktura ma swój numer i nie można jej już zmienić.
5. **Wyślij:** przez **E-mail** lub jako **PDF**. Gdy pieniądze dotrą, kliknij **Opłacone …**.

Przy większych zamówieniach warto założyć [zlecenie](#zlecenia). Łączy ono wszystko, od oferty przez wydruki i dowód
dostawy aż po płatność. Jeśli ciągle sprzedajesz to samo, utwórz do tego [artykuły](#artykuły).

Przeglądać faktury, wpisywać płatności i odhaczać przypomnienia możesz też na [iPhonie](iphone.md), na
[Androidzie](android.md) i na [stacji](station.md).

### Firma

![Firma](images/32-einst-firma.png)

Ustawienia › **Firma** zawiera wszystko, co widnieje na twoich dokumentach. Po prawej widzisz przykładową fakturę z
tymi danymi.

- **Adres i kontakt:** nazwa, właściciel lub zarząd, adres, rejestr handlowy.
- **Podatek:** **Zwolnienie podmiotowe z VAT** lub **Z VAT**, do tego numer podatkowy i NIP UE. Co jeszcze ustawiasz
  przy rozliczaniu VAT, przeczytasz w sekcji [Podatek](#podatek).
- **Bank i PayPal:** IBAN jest na każdej fakturze, a obok GiroCode, który skanują aplikacje bankowe. W **Inne konta**
  wpisujesz np. konto oszczędnościowe.
- **Papier firmowy:** logo (PNG, JPG lub SVG) i kolor. Więcej możliwości daje [projekt papieru
  firmowego](#projekt-papieru-firmowego).
- **Numery:** następny numer dla każdego typu dokumentu. **Zmień …** ustala format, np. RE-2026-0001, oraz to, czy
  numeracja zaczyna się od nowa co rok, co miesiąc czy nigdy. FilMaNH zapisuje każdą zmianę i to jest twój dowód na
  skok w numeracji.
- **Ustawienia domyślne:** język, termin płatności, skonto, ważność ofert, termin w wezwaniu i opłata za upomnienie
  dla nowych dokumentów.
- **Ceny brutto dla konsumentów:** nowe dokumenty dla osób prywatnych zaczynają się od cen z VAT.
- **Pouczenie o zwłoce dla konsumentów** (tylko Niemcy): z tym zdaniem na fakturze także klienci prywatni są w zwłoce
  30 dni po terminie płatności, bez wezwania do zapłaty (§ 286 Abs. 3 BGB).

### E-mail

FilMaNH może sam wysyłać dokumenty i wezwania do zapłaty. Wpisz do tego swoją skrzynkę w **Ustawienia › E-mail**. Bez
skrzynki otwiera się twój program pocztowy.

Zwykle wystarczą adres e-mail i hasło, a **Serwer poczty** FilMaNH znajduje sam. Potem wyślij sobie próbną wiadomość
przez **Wyślij e-mail testowy**.

- Niektórzy dostawcy wymagają osobnego hasła dla programów pocztowych (hasła aplikacji), na przykład Gmail, iCloud i
  Yahoo.
- Adresy Outlook.com i Hotmail nie działają. Microsoft nie przyjmuje już dla nich hasła.
- **Nadawca według celu:** faktury, wezwania do zapłaty, oferty i kontakt mogą mieć własnych nadawców. Puste pole
  oznacza skrzynkę powyżej.
- **Zapisz kopię w folderze „Wysłane”** odkłada każdą wiadomość także w twojej skrzynce. FilMaNH nigdy nie pobiera
  poczty.

Przed wysłaniem zawsze widzisz gotową wiadomość i możesz wszystko zmienić. Dopiero **Wyślij** ją wysyła. Hasło jest w
pęku kluczy komputera. Jeśli urządzeniem głównym jest stacja, to ona wysyła wiadomości, a hasło jest na niej
zaszyfrowane.

### Klienci

![Klienci](images/34-kunden.png)

**+** dodaje klienta, podwójne kliknięcie go edytuje. U góry filtrujesz firmy, osoby prywatne, archiwum i tagi. Pole
wyszukiwania znajduje dowolne dane, także osoby kontaktowe i NIP UE.

![Edycja klienta](images/41-kunde-bearbeiten.png)

- **Klient:** firma lub osoba prywatna, adres i kontakt. Urzędy w Niemczech potrzebują numeru **Leitweg-ID**. Numer
  klienta FilMaNH nadaje sam, jeśli żadnego nie wpiszesz.
- **Osoba kontaktowa** (przy firmach): **Główny kontakt** pojawia się w nowych dokumentach i w zwrocie w piśmie.
- **Adresy dostawy:** adres z opcją **Domyślny dla nowych dokumentów** sam trafia do dokumentu.
- **Warunki:** to, co masz ustalone z tym klientem, na przykład termin płatności, skonto, rabat, netto lub brutto.
  Nowe dokumenty to przejmują.
- **Notatka:** tylko dla ciebie.

Kilka warunków kryje w sobie więcej:

- **Sposób płatności polecenie zapłaty** wpisuje mandat SEPA klienta do nowych faktur, bez skonta, zobacz [Polecenia
  zapłaty](#polecenia-zapłaty).
- **Wysyłka** zapamiętuje, czy klient woli pocztę, e-mail czy **E-mail z XRechnung**, i wyróżnia w dokumencie
  odpowiedni przycisk.
- **E-mail do faktur** i **Kopia do** dotyczą faktur, korekt, wezwań do zapłaty i wyciągów z konta. Wszystko inne
  trafia do osoby kontaktowej.
- **Zwrot w piśmie** FilMaNH tworzy sam, np. „Szanowna Pani,”. Wpisujesz coś tylko wtedy, gdy ma brzmieć inaczej.
- **Blokada upomnień** wyłącza klienta z upominania, na życzenie do określonej daty.

**Sprawdzanie NIP UE:** **Sprawdź** pyta unijną usługę VIES, czy numer jest ważny. Dzieje się to tylko po twoim
kliknięciu, a do UE trafiają wtedy ten numer i twój własny. Jeśli masz własny NIP UE, dostajesz **Numer
potwierdzenia** jako dowód.

**Import klientów:** w menu **…** u góry **Importuj …** wczytuje plik CSV (np. z Lexware Office, sevdesk lub Excela)
albo vCard. W **Podgląd** widzisz, co zostanie przejęte. Klienci, którzy już istnieją, są pomijani, chyba że ich
zaznaczysz. Tam też znajdziesz eksport.

**Klient dodany dwa razy?** **Scal …** w menu **…** klienta przenosi dokumenty, zlecenia i wszystko inne do właściwego
i usuwa duplikat. Poza tym klientów z dokumentami można tylko archiwizować.

### Karta klienta

![Karta klienta](images/39-kundenakte.png)

Kliknij klienta, a po prawej zobaczysz jego historię: przychód, otwarte kwoty, jak szybko płaci, a do tego osoby
kontaktowe, zlecenia, dokumenty i płatności. Każdą pozycję otwiera jedno kliknięcie. **Dziennik zmian** zapisuje,
kiedy i które dane zmieniono.

**Aktywności:** zapisuj telefony, e-maile i spotkania przez **+**. **Przypomnienie** odezwie się w wybranym dniu. Gdy
ten dzień nadejdzie, jest też w Przeglądzie w sekcji **Do zrobienia**.

**Znane konta:** FilMaNH zapamiętuje, z którego numeru IBAN płaci klient, i po nim rozpoznaje go w następnym wyciągu.
**Zapomnij** usuwa numer.

**Wyciąg z konta …** (menu **…**) zestawia klientowi jego faktury na twoim papierze firmowym. **Pozycje otwarte**
pokazują, co jest jeszcze do zapłaty, a **Okres** wszystkie ruchy z saldem. Zapisujesz go jako PDF lub wysyłasz
e-mailem. Dokumentów w obcej walucie w nim nie ma.

**Ochrona danych:** to również jest w menu **…**.

- **Eksportuj dane osobowe …** (art. 15 RODO): wszystkie dane i dokumenty klienta jako ZIP, a do tego tekst z
  wymaganymi informacjami.
- **Zablokuj (ochrona danych) …:** gdy klient chce usunięcia danych, a jego dokumenty musisz jeszcze przechowywać, od
  razu znika wszystko, czego nie ma na dokumentach. Reszta zostaje zablokowana w archiwum, aż minie okres
  przechowywania. **Znieś blokadę** znów ją udostępnia, ale usunięte dane nie wracają.
- **Anonimizuj …:** dopiero gdy miną wszystkie okresy przechowywania. Wtedy dokumenty, płatności i dziennik znikają na
  stałe, zostaje tylko numer klienta. Okresy znajdziesz w sekcji [Archiwum](#archiwum).
- **Usuń …:** tylko dla klientów bez wystawionych dokumentów.

### Artykuły

![Artykuły](images/42-artikel.png)

To, co sprzedajesz częściej, dodajesz przez **+** jako artykuł: nazwa, cena, jednostka i gotowe. Gdy później wpiszesz
w dokumencie jego nazwę, numer lub EAN, FilMaNH przejmie wszystko.

- **Ceny progowe:** od określonej ilości obowiązuje inna cena. W dokumencie dopasowuje się ona do ilości, dopóki nie
  zmienisz jej ręcznie.
- **Koszt za jednostkę:** z niego FilMaNH oblicza **Marża**. Jeśli cena jest niższa od kosztów, widać **poniżej
  kosztów**. **Kontrola ceny** oznacza, że cena nie osiąga narzutu z Ustawienia › Koszty.
- **EAN, kod towaru, kraj pochodzenia:** do e-faktury i cła.

**Z projektu:** **Zapisz jako artykuł …** w projekcie przejmuje cenę sprzedaży i koszt własny za sztukę. Koszty
podążają potem same za projektem, na przykład gdy dojdą wydruki. Poczekaj z tym, aż wszystkie wydruki będą odliczone i
wszystkie szpule będą miały cenę. Inaczej zabraknie kosztów i cena wyjdzie za niska.

**Z listy:** **Importuj …** w menu **…** u góry wczytuje plik CSV. Obowiązkowa jest tylko kolumna **Nazwa**. Ceny
progowe zapisujesz jako „ilość: cena”, kilka rozdzielonych „|”, np. „10: 11,50 | 50: 10”. Czego nie da się odczytać,
pokazuje **Podgląd**. Istniejące artykuły są pomijane, chyba że je zaznaczysz.

Artykułów, które występują w dokumencie, nie można usunąć, tylko archiwizować. FilMaNH już ich wtedy nie podpowiada.

#### Stan magazynowy i miejsce

![Artykuł ze stanem magazynowym](images/63-artikel-bestand.png)

Drukujesz na zapas? Otwórz artykuł i kliknij **Prowadź stan …**. FilMaNH będzie wtedy wiedzieć, ile sztuk jest
gotowych i gdzie leżą. Przy usługach po prostu tego nie włączaj.

- **Wydaj …** i **Przyjmij …** zmieniają stan, a **Policz …** ustawia go na policzoną ilość. Pomyłka? W **Historia**
  przycisk **Cofnij** wycofuje ruch.
- **Miejsce w magazynie** i **Minimalny zapas** zmieniasz, klikając je.

**Wiele FilMaNH zapisuje sam:**

- Gotowy wydruk trafia do magazynu, jeśli jego plik druku jest połączony z artykułem. Anulowane wydruki i odpad się
  nie liczą. Możesz to wyłączyć opcją **Przyjmuj gotowe wydruki automatycznie**.
- Wystawiony dowód dostawy wydaje artykuły, a faktura tylko to, czego nie objął jeszcze żaden dowód dostawy.
  Anulowanie przywraca stan.
- Gdy stan nie wystarcza, i tak możesz wystawić dokument. Stan jest wtedy ujemny.

**Dodrukuj:** przez **Połącz plik druku …** mówisz FilMaNH, który plik należy do artykułu i ile sztuk daje jeden
wydruk. Gdy stan spadnie poniżej minimum, artykuł pojawia się w **Dodrukuj**. **Zaplanuj …** dodaje do [planu
druku](#8-plan-druku) tyle wydruków, żeby znów wystarczyło.

**Etykieta …** drukuje nazwę i numer, a na życzenie także cenę, miejsce w magazynie, kod QR i kod kreskowy.
Zeskanowanie kodu na komputerze, na stacji lub telefonem otwiera artykuł. Drukarki i szablony są te same co przy
[szpulach](#etykiety).

![Etykieta artykułu](images/64-artikel-etikett.png)

### Zlecenia

![Zlecenia](images/43-auftraege.png)

Zlecenie łączy wszystko, co należy do jednego zamówienia: ofertę, wydruki, dowód dostawy, fakturę, czas pracy i pliki.
W każdej chwili widzisz, co jest gotowe, co trzeba jeszcze dostarczyć, a co zafakturować.

**+** tworzy zlecenie, wystarczą tytuł, klient i termin dostawy. **Priorytet** wyróżnia pilne. Jeśli masz już
wystawioną ofertę, **Utwórz zlecenie** w jej menu **…** zrobi z niej zlecenie. Pozycje opcjonalne i alternatywne nie
są przenoszone.

Lista jest posortowana według terminu dostawy, a przekroczone terminy są czerwone. U góry są cztery liczby:

- **Portfel zleceń:** ile możesz jeszcze zafakturować z zamówionych zleceń
- **W perspektywie:** wartość twoich zapytań i ofert
- **Należności otwarte:** ile klienci są ci jeszcze winni
- **Termin przekroczony:** to, co pilne

Zlecenie można usunąć tylko, dopóki nie wystawiono żadnego dokumentu. Potem oznaczasz je prawym przyciskiem myszy jako
anulowane lub utracone.

#### W zleceniu

![Zlecenie](images/44-auftrag.png)

Każda zmiana zapisuje się od razu. W **Pozycje** jest to, co zamówił klient. Dwa paski pokazują dla każdej pozycji,
ile dostarczono i ile zafakturowano. Jeśli dla artykułu prowadzisz [stan](#stan-magazynowy-i-miejsce), widzisz też,
ile jest w magazynie i ilu sztuk brakuje. **Zaplanuj …** dodrukowuje resztę.

**Status zmienia się sam.** Nie musisz o niego dbać, podąża za dokumentami, wydrukami i czasem pracy:

| Status | Co się stało |
|---|---|
| **Zapytanie** | nie wystawiono jeszcze żadnego dokumentu |
| **Oferta wysłana** | wystawiono ofertę |
| **Zamówione** | zaakceptowano ofertę, wystawiono potwierdzenie zamówienia lub pierwszą fakturę |
| **W realizacji** | coś wydrukowano, zapisano czas pracy albo część dostarczono lub zafakturowano |
| **Gotowe** | wszystkie projekty zlecenia są zakończone |
| **Dostarczone** | wszystkie pozycje są dostarczone |
| **Zafakturowane** | wszystkie pozycje są zafakturowane |
| **Opłacone** | wszystko jest zafakturowane i żadna faktura nie jest już otwarta |
| **Utracone** | wszystkie oferty zostały odrzucone |

Kliknięcie statusu ustawia go ręcznie, także na **Anulowane**. Pokazuje to kropka za statusem. **Status z dokumentów**
sprawia, że znów zmienia się sam.

Bez pozycji **Wartość zlecenia** pochodzi z potwierdzenia zamówienia lub z najnowszej oferty, która nie została
odrzucona.

#### Dokumenty ze zlecenia

**Dokument** tworzy następny szkic i wypełnia go tym, co jest jeszcze otwarte:

- **Oferta** i **Potwierdzenie zamówienia:** wszystkie pozycje
- **Dowód dostawy:** to, czego jeszcze nie dostarczono
- **Faktura na pozostałą część** i **Faktura proforma:** to, czego jeszcze nie zafakturowano
- **Faktura zaliczkowa …:** udział (proponowane 30%) lub stała kwota
- **Faktura częściowa …:** pozycje, które zaznaczysz
- **Faktura końcowa:** reszta, z już odliczonymi zaliczkami. Po zaliczce tworzy ją także **Faktura na pozostałą
  część**.

Klient, numer zamówienia, adres dostawy i projekt przechodzą razem z nią. Jeśli masz już dokumenty bez zlecenia,
dodasz je przez **Przypisz dokumenty …** w menu **…**. Liczą się w sumach, ale nie zmieniają postępu pozycji. **Zapisz
fakturę zakupu** przypisuje do zlecenia wydatek.

#### Produkcja i czas pracy

**Produkcja** pokazuje [projekty](#10-projekty) zlecenia i jak daleko są ich wydruki. **Utwórz projekt** zaczyna nowy,
a **Przypisz projekt …** bierze istniejący. Gdy pierwsze części są gotowe, widać **Możliwa dostawa częściowa**.

**Czas pracy:** wpisz czynność i kliknij **Start**. Stoper liczy dalej, nawet gdy zamkniesz FilMaNH. **Zatrzymaj**
zaokrągla w górę do pełnych minut. Stoper nie był włączony? **Zapisz czas** dopisuje go później.

**Rozlicz** robi ze wszystkich otwartych czasów do rozliczenia fakturę w szkicu, z jedną pozycją na czynność. Jeśli
usuniesz szkic, czasy są znów otwarte.

#### Wykończenie

![Wykończenie](images/44b-nacharbeit.png)

Po wydruku często zostaje jeszcze praca: usunąć podpory, wyszlifować, sprawdzić, zapakować. **Wykończenie …** pod
pozycjami ustala dla każdej pozycji, co trzeba zrobić. **Zapamiętaj przy artykule dla przyszłych zleceń** sprawia, że
w następnym zleceniu kroki pojawią się same.

Kliknięcie kroku odhacza go dla wszystkich sztuk, kolejne kliknięcie to cofa. Prawym przyciskiem wpisujesz tylko
część, np. 12 z 25. Zlecenie ma status **Gotowe** dopiero wtedy, gdy wszystkie kroki są zrobione. Odhaczać możesz też
na Station i w telefonie.

#### Terminy w kalendarzu

**Dodaj do kalendarza** wpisuje termin do kalendarza na twoim komputerze. Ikona kalendarza jest obok terminu dostawy
zlecenia i przy każdym otwartym przypomnieniu na karcie klienta. Przy nieopłaconych fakturach **Dodaj do kalendarza**
jest w menu **…** i wpisuje dzień płatności.

Kalendarz pokazuje wpis, a ty go zatwierdzasz. Jeśli termin się później zmieni, kliknij jeszcze raz i usuń stary wpis,
jeśli nadal tam jest. Gdy termin minie, przycisk znika. W telefonie działa to tak samo.

#### Kalkulacja wynikowa

![Kalkulacja wynikowa](images/45-nachkalkulation.png)

Czy zlecenie się opłaciło? **Kalkulacja wynikowa** zestawia **Plan** i **Rzeczywiste**:

- **Marża pokrycia I:** przychód minus materiał, prąd, maszyna, części kupione i faktury zakupu
- **Marża pokrycia II:** po odjęciu jeszcze twojej pracy według ustawienia **Stawka godzinowa za twoją pracę**
- **Marża:** to, co zostaje z przychodu

**Koszty powyżej planu** pojawia się, gdy przekroczą plan o ponad 10%. **Niekompletne** oznacza, że nie wszystkie
wydruki są odliczone albo któraś szpula nie ma ceny. Koszty planowane są tylko wtedy, gdy każda pozycja to artykuł z
kosztami.

#### Pliki i historia

**Pliki** przyjmują rysunki, modele 3D, zdjęcia lub zamówienie, do 25 MB na plik. Są w każdej kopii zapasowej.
**Historia** zapisuje, co się kiedy wydarzyło, i nie można jej zmienić.

#### Faktura zbiorcza

Kilka dowodów dostawy, jedna faktura: w **Oferty** kliknij prawym przyciskiem wystawiony dowód dostawy i wybierz
**Faktura zbiorcza …**. Zaznacz dowody dostawy, które mają się na niej znaleźć, także z innych zleceń tego samego
klienta. **Utwórz fakturę** robi z tego szkic podzielony według dowodów dostawy. Mają one potem oznaczenie
**zafakturowane**. Jeśli usuniesz lub anulujesz fakturę, są znów otwarte.

#### Identyfikowalność materiału

Twój klient potrzebuje dowodu, czym drukowano? Dla dowodów dostawy należących do zlecenia lub projektu FilMaNH
wypisuje dla każdego wydruku część, datę, drukarkę, materiał, kolor, szpulę i pole **Partia**. W szkicu **Dołącz**
dodaje to zestawienie do dowodu dostawy, a **Zapisz …** zapisuje je jako PDF. Przy wystawionym dowodzie dostawy
znajdziesz je w menu **…**. Partia pochodzi z danych twojej szpuli.

### Oferty i faktury

![Faktury](images/35-rechnungen.png)

**Oferty** zawiera wszystko, co jest przed fakturą: oferty, potwierdzenia zamówień, dowody dostawy i faktury proforma.
**Faktury** zawiera faktury, korekty i cykle. **+** tworzy nowy dokument, a kliknięcie prawym przyciskiem pokazuje, co
można zrobić z istniejącym. **Do upomnienia** pokazuje faktury po terminie, w których minął też termin z ostatniego
wezwania.

#### Szkic

![Nowa faktura](images/36-rechnung.png)

Nowy dokument to **Szkic**. Zapisuje się podczas pisania, a po prawej widzisz PDF. W każdej chwili możesz go zmienić
lub usunąć.

- **Klient:** wpisz nazwę, numer lub miejscowość. Nowego dodasz od razu tutaj. **Bez zapisanego klienta** wpisuje
  adres tylko do tego dokumentu. Razem z klientem pojawiają się jego warunki.
- **Data:** faktury zawsze mają datę dnia, w którym je wystawiasz. **Data wykonania usługi** to dzień lub okres.
- **Płatność:** **Jeszcze nieopłacona** z terminem płatności i na życzenie ze skontem. Jeśli klient już zapłacił,
  wybierz sposób płatności, a faktura potwierdzi otrzymanie pieniędzy.
- **Podatek:** FilMaNH wybiera przypadek podatkowy według kraju i NIP UE i umieszcza na dokumencie odpowiednią
  adnotację, np. przy dostawach do UE, odwrotnym obciążeniu lub eksporcie. Towar wysyłany do krajów spoza UE, także do
  Szwajcarii, to eksport. Dla samych usług w tych krajach, np. projektu konstrukcyjnego, wybierz **Usługa poza UE,
  niepodlegająca VAT**.
- **Ceny:** **Netto** lub **Brutto**. Przy przełączaniu FilMaNH je przelicza.

**Zapłacono gotówką?** FilMaNH nie jest kasą fiskalną i nie prowadzi księgi kasowej. Przychody gotówkowe rejestrujesz
w swojej kasie. Faktura odnotowuje tylko, że pieniądze tam trafiły.

#### Pozycje

![Oferta z nagłówkiem i pozycją opcjonalną](images/46-angebot-positionen.png)

Podczas pisania FilMaNH podpowiada artykuły i wcześniejsze pozycje, ↓ i Enter je przejmują. Enter w cenie ostatniego
wiersza zaczyna następny.

Menu **…** obok każdej pozycji daje więcej:

- **Rabat, numer artykułu …:** rabat tylko dla tej pozycji, a do tego dane do e-faktury i cła. **Rabat** pod sumami
  dotyczy całego dokumentu.
- **Nagłówek, tekst, suma częściowa, podział strony:** porządkują dłuższe dokumenty.
- **Pozycja opcjonalna** (dodatkowo na życzenie) i **Pozycja alternatywna** (zamiast innej): tylko w ofercie. Klient
  widzi cenę, ale nie wlicza się ona do sumy. Gdy robisz z oferty fakturę, FilMaNH pyta, które z nich mają się na niej
  znaleźć.
- **Zapisz jako artykuł …:** zapamiętuje pozycję na następny raz.

**Teksty:** wstęp i zakończenie pochodzą z [szablonów tekstów](#szablony-tekstów) i można je zmienić w dokumencie.

#### Więcej szczegółów

**Dodaj dane** pod tekstami uzupełnia to, czego nie potrzebuje każdy dokument:

- **Adres dostawy**, jeśli jest inny
- **Odniesienia:** numer zamówienia, projekt, umowa lub dowód dostawy
- **Waluta obca:** waluta i kurs ze źródłem. VAT jest wtedy na dokumencie dodatkowo w euro (§ 16 Abs. 6 UStG).
  GiroCode, polecenie zapłaty i faktura na małą kwotę są dostępne tylko w euro.
- **Polecenie zapłaty SEPA**, zobacz [Polecenia zapłaty](#polecenia-zapłaty)
- **Wysyłka i cło:** sposób wysyłki, numer przesyłki, waga, Incoterms, numer EORI
- **Załączniki:** PDF, obrazy, CSV, XLSX lub ODS. Najwyżej 20 plików, każdy do 10 MB, razem do 20 MB. Potem są częścią
  pliku PDF i e-faktury.

#### Zaliczka i faktura końcowa

Większe zlecenia rozliczasz etapami. W szkicu wybierasz **Typ**, a ze [zlecenia](#dokumenty-ze-zlecenia) te faktury
powstają bezpośrednio.

- **Faktura zaliczkowa:** pieniądze przed wykonaniem usługi.
- **Faktura częściowa:** za część, która jest już gotowa. W fakturze końcowej nie jest odliczana.
- **Faktura końcowa:** **Odlicz zaliczkę …** odejmuje zaliczki z numerem, datą i podatkiem. **Pozostało do zapłaty**
  podaje resztę.

#### Faktura proforma i dowód dostawy

**Faktura proforma:** do celów celnych, nie do zapłaty. Ma własny numer i nie zawiera e-faktury. Wpisz **Wysyłka i
cło**, a dla każdej pozycji kod towaru i pochodzenie.

**Dowód dostawy:** pozycje i ilości bez cen. Jeśli wpiszesz ceny w szkicu, przejmie je później faktura.

#### Wystawianie

**Przed wystawieniem** wymienia, czego jeszcze brakuje, np. NIP UE przy dostawie do UE.

**Wystaw** pokazuje do sprawdzenia numer, odbiorcę, datę i kwotę. Potem dokument jest zatwierdzony na stałe: nie można
go zmienić ani usunąć, a PDF zostaje taki, jaki jest. Jeśli wkradł się błąd, pomoże [Anulowanie](#anulowanie).

**Faktury na małą kwotę** do 250 € brutto (Austria 400 €) nie wymagają odbiorcy. Bez niego nie zawierają e-faktury.
Dotyczy to tylko faktur w euro i tylko z VAT lub ze zwolnieniem podmiotowym, a nie dostaw zagranicznych zwolnionych z
podatku, faktur końcowych, poleceń zapłaty i sprzedaży na odległość.

#### Wystawione dokumenty

- **PDF** zapisuje dokument.
- **E-mail** otwiera gotową wiadomość z plikiem PDF w załączniku. Urzędy i klienci z wysyłką **E-mail z XRechnung**
  dostają dodatkowo XRechnung.
- **Opłacone …** wpisuje [płatność](#płatności-przy-fakturze), także częściową.
- **Wezwij do zapłaty …** pojawia się, gdy tylko faktura jest po terminie, zobacz [Wezwania do
  zapłaty](#wezwania-do-zapłaty).

W menu **…** robisz z jednego dokumentu następny: z oferty potwierdzenie zamówienia lub fakturę, a z faktury dowód
dostawy. Znajdziesz tam też **Kopia jako szkic**, **Zapisz XRechnung …**, a przy ofertach **Zaakceptowane** i
**Odrzucone**. Gdy wystawiasz z oferty potwierdzenie zamówienia lub fakturę, sama staje się zaakceptowana.

**Historia** pokazuje, kiedy dokument wystawiono, wysłano, opłacono lub wezwano do zapłaty. **Przechowywać do** podaje
koniec ustawowego okresu, zobacz [Archiwum](#archiwum).

### Anulowanie

Wystawione dokumenty nigdy nie są usuwane, ich numery pozostają bez luk. Zamiast tego w menu **…** jest **Anuluj**.

- **Faktura:** FilMaNH od razu wystawia fakturę korygującą na całą kwotę. Jeśli klient już zapłacił, widnieje to na
  niej jako zwrot. **Zwrócone …** zapisuje, że pieniądze zostały oddane.
- **Tylko część jest błędna?** **Utwórz fakturę korygującą** w menu **…** poprawia pojedyncze pozycje.
- **Faktura zaliczkowa:** jeśli odliczyła ją już faktura końcowa, najpierw anulujesz tę drugą.
- **Oferta, potwierdzenie zamówienia, dowód dostawy i faktura proforma** mają potem status **Anulowane**. **Otwórz
  ponownie** to cofa.

### Faktury cykliczne

![Cykl](images/47-serien.png)

Do wszystkiego, co powtarza się regularnie, na przykład umowy serwisowej. Najszybciej zaczniesz od faktury, która już
istnieje: w menu **…** wybierz **Utwórz jako cykliczną …**. Pusty cykl zaczynasz w **Faktury** przez **+** › **Nowy
cykl …**.

Ustal, jak często, od kiedy i do kiedy. Po prawej widzisz najbliższe terminy. Ważny jest ten wybór:

- **Sprawdź jako szkic:** widzisz każdą fakturę, zanim zostanie wysłana.
- **Wystaw od razu:** FilMaNH wystawia je sam.

Wpisz w temacie lub pozycjach \`{month}\`, \`{quarter}\`, \`{year}\` lub \`{service_period}\`, a FilMaNH wstawi właściwy
okres. „Serwis {month}” staje się „Serwis grudzień 2026”.

**Jeśli FilMaNH był wyłączony,** nadrabia pominięte terminy. Adres i mandat polecenia zapłaty są za każdym razem
pobierane na nowo z danych klienta. Jeśli coś się nie uda, faktura zostaje szkicem albo cykl się zatrzymuje. Jedno i
drugie zgłasza Przegląd.

Na stronie cyklu zmieniasz szablon i ustawienia. **Utwórz teraz** przyspiesza najbliższy termin, a **Wstrzymaj**
pomija terminy do **Wznów**. Jeśli usuniesz cykl, jego faktury zostają.

### Płatności

![Płatności](images/48-zahlungen.png)

Kto zapłacił? Najszybciej odpowie na to wyciąg z konta. Liczba obok **Płatności** na pasku bocznym podaje faktury po
terminie, do których możesz wysłać wezwanie.

#### Wyciąg z konta

1. Pobierz wyciąg z bankowości internetowej lub z PayPal. FilMaNH czyta **camt.052, camt.053, camt.054** (XML lub
   ZIP), **MT940** i **CSV** z każdego banku.
2. Kliknij **Wczytaj wyciąg …**. Przy CSV FilMaNH pokazuje, jak rozumie kolumny. Możesz to zmienić.
3. Do każdej transakcji FilMaNH proponuje pasującą fakturę. **Przyjmij pewne propozycje: …** przypisuje naraz
   wszystkie z zieloną kropką.

Nawet jeśli dwa wyciągi się nakładają, nic nie trafia do środka dwa razy. Transakcje oczekujące FilMaNH pomija.

Po czym FilMaNH rozpoznaje płatność: po numerze faktury, po kwocie (także ze skontem) i po koncie klienta. Rozpoznaje
też płatności zbiorcze i częściowe, nadpłaty i zwroty poleceń zapłaty.

**Brak pasującej propozycji?** **Inna …** lub **Przypisz …** otwiera transakcję. Tam samodzielnie szukasz faktury i
decydujesz, co zrobić z różnicą: **Reszta pozostaje otwarta**, **Reszta jako skonto** lub **Reszta jako opłata
bankowa**. Sprawy prywatne i opłaty za konto znikają przez **Ukryj**. **Cofnij przypisanie** w menu prawego przycisku
naprawia pomyłkę.

Gdy przyjdzie **Zwrot polecenia zapłaty**, FilMaNH cofa płatność, a faktura jest znów otwarta.

#### Płatności przy fakturze

**Opłacone …** przy fakturze zapisuje płatność wpisaną ręcznie. Jeśli klient w terminie skonta zapłaci kwotę po
potrąceniu, faktura jest opłacona.

Nie wszystko jest płatnością. **Rozlicz bez płatności …** w menu **…** zamyka fakturę, choć nie wpływają pieniądze:

- **Skonto** i **Opłata bankowa** dla małych różnic
- **Rabat**, gdy idziesz klientowi na rękę
- **Nieściągalna należność**, gdy pieniędzy już nie odzyskasz

Przy rabacie i nieściągalnej należności trzeba podać powód. Skonto, rabat i nieściągalna należność zmniejszają przy
metodzie memoriałowej VAT w miesiącu, w którym je wpiszesz (§ 17 UStG).

**Klient zapłacił za dużo?** Widać to przy fakturze jako **Nadpłata klienta**. W menu **…** zapisujesz, że nadpłata
została zwrócona (**Zwróć nadpłatę …**), albo przeznaczasz ją na inną fakturę (**Rozlicz z inną fakturą …**).

**Pomyłka przy wpisywaniu?** **×** obok płatności ją usuwa.

#### Pozycje otwarte

![Pozycje otwarte](images/49-offene-posten.png)

Kto jest ci winien pieniądze i od kiedy? **Pozycje otwarte** pokazują to według klientów. Kliknięcie przedziału u
góry, np. **31–60 dni**, filtruje listę. Przez **Dzień bilansowy** zobaczysz stan z wcześniejszego dnia, na przykład
do zamknięcia roku. **PDF** i **CSV** zapisują listę.

#### Polecenia zapłaty

Dzięki poleceniu zapłaty SEPA samodzielnie pobierasz należności z faktur. Konfigurujesz to raz:

1. W Ustawienia › **Firma** wpisz swój **Identyfikator wierzyciela**. Dostaniesz go w Bundesbanku, a w Austrii w
   Nationalbanku. **Wyprzedzenie polecenia zapłaty** ustala, ile dni po wystawieniu faktury następuje pobranie,
   domyślnie 14.
2. Przy kliencie w **Warunki** ustaw sposób płatności na polecenie zapłaty, a w jego karcie w **Mandaty SEPA** wpisz
   przez **+** mandat, który ci podpisał. Dla firm jest **Polecenie zapłaty B2B**. Po 36 miesiącach bez polecenia
   zapłaty mandat wygasa.

Od tej pory nowe faktury dla tego klienta same zawierają polecenie zapłaty, bez skonta. Faktura od razu zapowiada też
pobranie, więc osobne uprzedzenie nie jest potrzebne.

Aby pobrać pieniądze, przejdź do Płatności › **Polecenia zapłaty**. **Utwórz plik poleceń zapłaty …** zapisuje plik
(pain.008), który wczytujesz w bankowości internetowej. Jeśli fakturze czegoś brakuje, obok widać powód. Jeśli dzień
przypada za wcześnie, FilMaNH bierze najbliższy dzień roboczy banków.

Z opcją **Zapisz płatności w dniu pobrania** faktury uchodzą tego dnia za opłacone. Bez zaznaczenia FilMaNH czeka na
wyciąg z konta. Jeśli bank nie przyjął pliku, pomoże **Odrzuć …**. Już wpisane płatności przy tym zostają: usuń je w
fakturze przez **×**, a potem pobierz należności na nowo.

### Wezwania do zapłaty

![Wezwanie do zapłaty](images/37-mahnen.png)

Gdy faktura jest po terminie, **Wezwij do zapłaty …** otwiera gotowe pismo. Etap, nowy termin i tekst proponuje
FilMaNH, od uprzejmego **Przypomnienie o płatności** po **Ostateczne wezwanie do zapłaty**. **Utwórz** zapisuje
wezwanie na stałe, potem wybierasz **PDF** lub **E-mail**.

Jeśli klient ma więcej faktur po terminie, zaznaczasz je i wszystko trafia do jednego pisma.

**Czego możesz żądać,** FilMaNH oblicza według prawa. To ty decydujesz, czy z tego skorzystasz:

| | Niemcy | Austria |
|---|---|---|
| **Odsetki za opóźnienie** od firm | stopa bazowa + 9 punktów (§ 288 BGB) | stopa bazowa + 9,2 punktu (§ 456 UGB) |
| **Odsetki za opóźnienie** od konsumentów | stopa bazowa + 5 punktów | 4% |
| Początek zwłoki | 30 dni po terminie płatności lub po pierwszym wezwaniu | dzień po terminie płatności |
| **Rekompensata ryczałtowa 40,00 €** | tylko od firm (§ 288 Abs. 5 BGB) | tylko od firm (§ 458 UGB) |

- Konsumenci w Niemczech są w zwłoce dopiero po wezwaniu, chyba że na fakturze jest **Pouczenie o zwłoce dla
  konsumentów** (zobacz [Firma](#firma)).
- **Opłata za upomnienie:** od 2. wezwania FilMaNH proponuje twoją wartość domyślną. Pierwsze wezwanie, które dopiero
  wywołuje zwłokę, nie może nic kosztować. Opłata jest zaliczana na rekompensatę ryczałtową.
- Stopę bazową FilMaNH ma w sobie. Jeśli brakuje nowej, okno o tym mówi, a dostarczy ją następna aktualizacja.

**Bez wezwań dla jednego klienta:** ustaw w jego **Warunki** opcję **Blokada upomnień**, na życzenie z datą końcową.

#### Seria upomnień

![Seria upomnień](images/50-mahnlauf.png)

Wezwania dla wszystkich naraz: Płatności › **Seria upomnień** wymienia faktury po terminie według klientów. Zaznaczone
są te, w których minął ostatni termin.

1. Sprawdź zaznaczenia. **Jedno pismo na klienta** łączy kilka faktur.
2. Kliknij **Utwórz upomnienia: …**.
3. **Zapisz wszystko jako PDF …** do wydruku albo **E-mail** przy każdym piśmie.

Po etapie **Ostateczne wezwanie do zapłaty** nic już nie jest zaznaczone. Wtedy pomoże następny krok.

#### Zestawienie należności

Jeśli ktoś mimo wezwania nie płaci, biuro windykacyjne, prawnik lub sąd potrzebują zestawienia. W **Klienci** kliknij
klienta prawym przyciskiem i wybierz **Zestawienie należności …**. FilMaNH sumuje należność główną, odsetki, koszty
upomnień i rekompensatę ryczałtową.

**Kopiuj tekst do nakazu zapłaty** umieszcza liczby w schowku w postaci pasującej do elektronicznego wniosku o nakaz
zapłaty (Online-Mahnantrag).

### Wydatki

![Wydatki](images/51-ausgaben.png)

Tu trafiają faktury, które przychodzą do ciebie: za filament, części zamienne, prąd, oprogramowanie. FilMaNH
przypomina, zanim któraś stanie się wymagalna albo wygaśnie skonto.

#### Rejestrowanie faktury zakupu

![Faktura zakupu](images/52-ausgabe.png)

Przeciągnij fakturę do okna jako PDF, e-fakturę lub zdjęcie.

- **E-faktury** (XRechnung, ZUGFeRD, Factur-X) FilMaNH wypełnia w całości i sprawdza dane obowiązkowe, sumy i podatek.
- **Przy innych plikach PDF i zdjęciach** przepisujesz dane. Plik jest już dołączony.

Jeśli FilMaNH zna dostawcę, wstawia jego ustawienia domyślne. Nowego tworzy po kliknięciu **Zapisz**. Jeśli coś się
nie zgadza, widać to u góry, na przykład gdy podatek nie pasuje do stawki albo faktura jest już zapisana.

- **Kategoria:** według niej porządkuje zestawienie przychodów i wydatków, np. **Materiały i towary** lub
  **Oprogramowanie i abonamenty**. **Niskocenne składniki majątku** sięgają 800 € netto (Austria 1000 €), powyżej są
  to **Środki trwałe**.
- **Przypadek podatkowy:** z opcją **Wg kraju: …** FilMaNH wybiera go sam. Faktury z UE to nabycie i wymagają NIP UE
  dostawcy, a dla wszystkich innych krajów przyjmuje § 13b. Jeśli towar przychodzi spoza UE, np. filament z Chin,
  wybierz samodzielnie **Import (VAT z importu)**.
- **Kwoty:** wystarczy jedna, FilMaNH wylicza pozostałe. **Inna stawka lub kategoria** dzieli fakturę.
- **Zlecenie:** dzięki temu faktura liczy się w jego [kalkulacji wynikowej](#kalkulacja-wynikowa).

Oryginalny plik zostaje zapisany bez zmian. E-fakturę FilMaNH pokazuje po prawej w czytelnej postaci. Jeśli to
dostawca oddaje ci pieniądze, zaznacz **Korekta od dostawcy**. Błąd w zapisie? Wybierz **Anuluj …** w menu prawego
przycisku, dopóki nic nie zapłacono.

#### Dostawcy

**Dostawcy** pokazują, u kogo i za ile kupujesz. W **Ustawienia domyślne** zapisujesz to, co jest takie samo na każdej
fakturze, np. kategorię, sposób płatności lub skonto. Usunąć można tylko dostawcę bez faktur, w przeciwnym razie
zostaje **Archiwizuj**.

#### Zapłać

Przelew za wszystkie otwarte faktury naraz: **Zapłać** zaznacza to, co w ciągu najbliższych 7 dni stanie się wymagalne
lub czego skonto wtedy wygasa. **Utwórz plik przelewów …** zapisuje przelew zbiorczy (pain.001) do bankowości
internetowej. Wcześniej potrzebujesz tylko swojego numeru IBAN w danych firmy.

Polecenie zapłaty, karta i PayPal płacą się same, więc te faktury są osobno. **Zapisz płatności na dzień wykonania**
działa tak jak przy [poleceniach zapłaty](#polecenia-zapłaty). **Odrzuć …** usuwa tutaj także płatności, które wpisano
razem z plikiem i których nie ma jeszcze na wyciągu z konta.

#### Wynik (metoda kasowa)

**Wynik (metoda kasowa)** zestawia przychody i wydatki w każdym miesiącu, według dnia płatności. **PDF** zapisuje go
jako wstępny: brakuje amortyzacji, wypłat prywatnych, płatności do urzędu skarbowego i wydatków bez faktury. Nie
zastępuje to zeznania podatkowego.

### Przychód

![Przychód](images/38-umsatz.png)

**Przychód** pokazuje, jak idzie ci rok: przychód netto, otrzymane pieniądze, otwarte kwoty i przychód według klienta.
Przy zwolnieniu podmiotowym widać, jak blisko jest limit. Liczy się tylko twoja własna waluta, o dokumentach w innej
informuje uwaga u góry. **CSV** zapisuje każdą tabelę.

#### Marża pokrycia

![Marża pokrycia](images/53-deckungsbeitrag.png)

Przychód to nie zysk. **Marża pokrycia** pokazuje, co zostaje po odjęciu kosztów, dla klienta, artykułu lub zlecenia.
Przy zleceniach liczą się prawdziwe koszty z [kalkulacji wynikowej](#kalkulacja-wynikowa), a poza tym koszty artykułu.

**!** oznacza niekompletne dane. Brakuje wtedy na przykład ceny szpuli albo któryś wydruk nie jest odliczony. Najedź
myszą, a zobaczysz, czego brakuje.

#### Wskaźniki

- **Stan na dziś:** co jest otwarte, po terminie lub wkrótce wymagalne. Kliknięcie tam prowadzi.
- **Skuteczność ofert:** ile twoich ofert jest przyjmowanych, według liczby i wartości.
- **Czas płatności:** ile czasu potrzebują twoi klienci i kto zwleka najdłużej.
- **Najlepsi klienci i artykuły:** po dziesięć pozycji z największym przychodem.

### Podatek

![Podatek](images/54-steuer.png)

FilMaNH oblicza twoje zgłoszenia do urzędu skarbowego i przypomina o terminach. **Wysłać musisz je samodzielnie:**
przepisujesz wartości do Mein ELSTER lub FinanzOnline albo wczytujesz tam plik.

Najpierw w Ustawienia › **Firma** › **Podatek** ustawiasz, co cię dotyczy. Wie to twoje biuro rachunkowe albo
znajdziesz to w decyzji podatkowej:

- **Metoda rozliczania:** **Metoda memoriałowa** liczy fakturę z chwilą wykonania usługi, a **Metoda kasowa** dopiero
  z wpływem pieniędzy. Zaliczki zawsze liczą się z płatnością.
- **Deklaracja VAT:** co miesiąc, co kwartał lub tylko raz w roku.
- **Stałe przedłużenie terminu** (tylko Niemcy): każda deklaracja VAT miesiąc później. Kto składa ją co miesiąc,
  wpisuje do tego **Specjalna zaliczka**, a FilMaNH odlicza ją w grudniu.
- **Informacja podsumowująca:** co miesiąc lub co kwartał, gdy tylko masz NIP UE. W Austrii podąża za UVA.
- **Sprzedaż na odległość w UE:** dla sprzedaży osobom prywatnym w innych krajach UE przez One-Stop-Shop (OSS).
  FilMaNH liczy wtedy z podatkiem kraju przeznaczenia.

#### Terminy

**Terminy** wymieniają wszystkie zgłoszenia roku z ich stanem. Po wysłaniu klikasz w zgłoszeniu **Oznacz jako złożoną
…**. Jeśli liczby później się zmienią, FilMaNH da znać: **zmieniono od złożenia**. Wtedy wysyłasz korektę.

| Zgłoszenie | Niemcy | Austria |
|---|---|---|
| Deklaracja VAT (UVA) | 10. dnia następnego miesiąca, ze stałym przedłużeniem terminu miesiąc później | 15. dnia drugiego miesiąca po okresie |
| tylko raz w roku | 31 lipca następnego roku | |
| Informacja podsumowująca | 25. dnia następnego miesiąca | koniec następnego miesiąca |
| OSS | koniec miesiąca po kwartale | tak samo |

Jeśli termin przypada na weekend lub ogólnokrajowe święto (Austria: także Wielki Piątek i 24.12.), obowiązuje
najbliższy dzień roboczy, tylko nie przy OSS. Święta regionalne się nie liczą.

**FilMaNH ostrzega cię przed limitami:**

| Limit | Niemcy | Austria |
|---|---|---|
| Zwolnienie podmiotowe z VAT | 25 000 € w poprzednim roku, 100 000 € w bieżącym roku | 55 000 €, w bieżącym roku 60 500 € |
| Metoda kasowa | 800 000 € obrotu w poprzednim roku | 110 000 € |
| Deklaracja VAT co miesiąc | ponad 9000 € VAT w poprzednim roku | ponad 100 000 € obrotu |
| Deklaracja VAT co kwartał | ponad 2000 € VAT w poprzednim roku | |
| Informacja podsumowująca co miesiąc | dostawy do UE powyżej 50 000 € w kwartale | podąża za UVA |
| Sprzedaż na odległość | 10 000 € | 10 000 € |

Przy zwolnieniu podmiotowym zamiast zgłoszeń widzisz swój obrót i limit.

#### Deklaracja VAT

![Deklaracja VAT](images/55-voranmeldung.png)

Tabela odpowiada formularzowi i ma te same numery pól. Kliknij któryś, a zobaczysz każdy dokument, który za nim stoi.
VAT naliczony pochodzi z twoich [wydatków](#wydatki).

- **PDF** i **Lista dokumentów** (CSV) służą do przepisania i archiwizacji.
- **Plik dla FinanzOnline** (Austria) zapisuje UVA (U30) jako XML. Wymaga to 9-cyfrowego numeru podatkowego w danych
  firmy.

#### Informacja podsumowująca

**VAT-UE** wymienia dostawy i usługi dla firm w innych krajach UE, dla każdego NIP UE w pełnych euro. Jeśli brakuje
numeru lub nie został sprawdzony, widać to obok, zobacz [Klienci](#klienci). **Plik dla ELSTER** (CSV) lub **Plik dla
FinanzOnline** (XML) wczytujesz w odpowiednim portalu.

#### OSS

Tu widzisz, jak blisko jest **Próg** 10 000 €, a pod spodem deklarację za kwartał według krajów. **CSV** zapisuje ją
do przepisania do portalu: w Niemczech w BZSt, w Austrii w FinanzOnline.

### Archiwum

![Archiwum](images/56-archiv.png)

Podatek › **Archiwum** jest na dzień, w którym ktoś zapyta.

- **Eksport do kontroli podatkowej:** przy kontroli urząd skarbowy chce dostać twoje dane w formie elektronicznej (§
  147 Abs. 6 AO). **Eksportuj …** pakuje je do pliku ZIP, który czytają programy kontrolne takie jak IDEA.
- **Dokumentacja procedur:** FilMaNH pisze szkic o tym, jak powstają i są zabezpieczane twoje faktury. Miejsca w
  nawiasach kwadratowych uzupełniasz samodzielnie.
- **Wszystkie dane sprzedaży:** plik ZIP ze wszystkim, na wypadek przeprowadzki do innego programu lub gdy chcesz mieć
  własną kopię.
- **Klienci z upływem okresów:** ich dane trzeba usunąć, jeśli nic nie stoi na przeszkodzie (art. 17 RODO).
  **Anonimizuj …** prowadzi do klienta.

**Tyle musisz przechowywać dokumenty,** licząc od końca roku:

| Dokument | Niemcy | Austria |
|---|---|---|
| Faktury, korekty, faktury zakupu, wyciągi z konta | 8 lat | 7 lat |
| Oferty, potwierdzenia zamówień, faktury proforma, wezwania do zapłaty | 6 lat | 7 lat |
| Dokumentacja procedur | 10 lat | 7 lat |
| Dowody dostawy | do wystawienia faktury | 7 lat |

Okres zaczyna się z końcem roku kalendarzowego. Nie kończy się, dopóki urząd skarbowy może jeszcze zmienić podatek
(Festsetzungsfrist). W razie wątpliwości zapytaj swoje biuro rachunkowe. FilMaNH niczego sam nie usuwa.

### Dla księgowego

**Dla księgowego …** u góry w **Faktury** pakuje wszystko za wybrany okres do pliku ZIP: twoje dokumenty i wezwania
jako PDF, faktury zakupu w oryginale i listy jako CSV. Wybierz okres, kliknij **Zapisz …**, wyślij i gotowe.

**Twoje biuro rachunkowe pracuje z DATEV?** Zaznacz **Pakiet księgowań DATEV** (tylko Niemcy). Biuro powie ci, co
wpisać, a FilMaNH to zapamięta:

- **Numer doradcy**, **Numer klienta biura** i **Plan kont** (SKR 03 lub SKR 04)
- **Dłużnicy** i wierzyciele: wszyscy na jednym koncie zbiorczym albo każdy z własnym kontem, wtedy z K-1001 powstaje
  np. 11001
- inne **Konta**, jeśli są potrzebne. Puste pole oznacza konto z planu kont. Tylko dla przychodów z 0% VAT musisz
  wpisać konto samodzielnie.

Płatności, skonto i opłaty bankowe są w pakiecie tylko wtedy, gdy zaznaczysz **Księguj też płatności, skonta i opłaty
bankowe**. W przeciwnym razie biuro księguje je z wyciągów z konta. Pakiet nie jest zatwierdzony na stałe, robi to
biuro po sprawdzeniu. Jeśli dokumentowi w obcej walucie brakuje kursu, zapis zostaje przerwany z komunikatem.

### Projekt papieru firmowego

![Papier firmowy](images/33-briefbogen.png)

Logo i kolor to dla ciebie za mało? **Projektuj papier firmowy …** w Ustawienia › **Firma** pokazuje stronę tak, jak
zostanie wydrukowana. Każda zmiana dotyczy nowych dokumentów. Wystawione zachowują swój wygląd.

- **Szablon:** **Klasyczny**, **Nowoczesny**, **Kompaktowy** lub **Pusta** na początek.
- **Wstaw:** tekst, obraz, linia, kształt, stopka lub logo. Przeciągnij je na miejsce, uchwyty zmieniają rozmiar, a
  podwójne kliknięcie edytuje tekst.
- **Wstaw pole** wstawia informację z danych firmy, np. IBAN. Gdy zmienisz ją tam, zmieni się też tutaj.
- **Warstwy** po lewej: to, co jest u góry, leży z przodu. Oko ukrywa, kłódka blokuje.
- **Czcionka:** sześć jest w zestawie. **Na tym komputerze** bierze zainstalowaną, a **Wczytaj czcionkę …** plik TTF
  lub OTF.
- **Tło (papier):** wybierz PDF ze swojej drukarni lub obraz A4. Strona 2 służy dla kolejnych stron.

Pole adresowe, blok informacji i pozycje mają stałe miejsce wg DIN 5008, aby pasowała koperta z okienkiem. Jeśli
element leży w polu adresowym albo zasłania blok informacji lub tekst, ma czerwoną ramkę.

**Klawisze:** przy przeciąganiu elementy przyciągają się do siebie, z wciśniętym ⌘ (Windows: Ctrl) nie. Strzałki
przesuwają o 0,5 mm, z ⇧ o 5 mm. ⌘Z cofa, ⌘D duplikuje, ⌘+ i ⌘− powiększają i pomniejszają.

### Szablony tekstów

![Szablony tekstów](images/40-textvorlagen.png)

FilMaNH ma gotowe teksty do dokumentów, wezwań do zapłaty i e-maili. Jeśli wolisz własne, otwórz Ustawienia ›
**Firma** › **Szablony tekstów** › **Edytuj …**.

1. Po lewej wybierz przeznaczenie, np. **Faktura** lub **Pierwsze wezwanie do zapłaty**, a u góry język.
2. **Utwórz własny szablon** zaczyna od wbudowanego tekstu.
3. Pisz. Po prawej widzisz podgląd z prawdziwymi wartościami.
4. Zaznacz **Domyślny dla nowych dokumentów**, aby szablon obowiązywał od teraz.

Jeśli masz ich kilka, w dokumencie i przy wezwaniu wybierasz właściwy obok **Teksty**.

**Symbole zastępcze** FilMaNH zamienia przy wystawianiu na prawdziwe wartości. Wstawiasz je przez **{ }**, a menu
pokazuje tylko pasujące. Najważniejsze:

| Obszar | Symbole zastępcze |
|---|---|
| Klient | \`{salutation}\`, \`{customer}\`, \`{customer_number}\`, \`{contact}\` |
| Dokument | \`{number}\`, \`{date}\`, \`{due}\`, \`{valid_until}\`, \`{subject}\`, \`{order_ref}\`, \`{order_no}\`, \`{project}\`, \`{delivery_date}\` |
| Okres | \`{service_period}\`, \`{month}\`, \`{quarter}\`, \`{year}\` |
| Kwoty | \`{amount}\`, \`{net}\`, \`{open}\`, \`{discount}\`, \`{discount_amount}\`, \`{discount_date}\` |
| Wydruk | \`{material}\`, \`{weight}\`, \`{print_time}\` z projektu dokumentu |
| Wezwanie do zapłaty | \`{dunning_level}\`, \`{invoices}\`, \`{fee}\`, \`{interest}\`, \`{deadline}\`, \`{several}\` |
| Firma | \`{company}\`, \`{sender}\` |

Na dokumencie zwrot w piśmie stoi już nad tekstem, \`{salutation}\` jest przeznaczony do e-maili.

**Tekst pokazywany tylko czasami:** \`{if discount}…{else}…{/if}\` pokazuje pierwszą część, gdy jest wartość, a w
przeciwnym razie drugą. Przykład: \`{if discount}Przy zapłacie do {discount_date} mogą Państwo potrącić
{discount}.{else}Płatne do {due} bez potrąceń.{/if}\`. \`{if not discount}\` odwraca warunek. W wezwaniach \`{if several}\`
dotyczy pism obejmujących kilka faktur.

## 15. Ustawienia

**Ustawienia** są na pasku bocznym, a na Macu także w menu FilMaNH (⌘,).

### Ogólne

- **Wygląd:** jasny, ciemny lub taki jak w systemie.
- **Kolory:** **Kolorowe** lub **Neutralne**. Neutralne zabierają symbolom i kartom ich własny kolor.
- **Język:** siedem do wyboru. Bez wyboru obowiązuje język systemu.
- **Działaj dalej po zamknięciu** i **Uruchamiaj z systemem:** najlepiej zostaw włączone jedno i drugie, wtedy FilMaNH
  nie umknie żaden wydruk.

### Powiadomienia

![Powiadomienia](images/21b-einst-mitteilungen.png)

Dla każdego zdarzenia wybierasz, czy powiadamiają **Komputer** i **Telefon**. Domyślnie włączone są:

- **Gotowe**, na obu
- **Usterka**, na obu: drukarka zatrzymała się, przerwała albo jest niedostępna w trakcie druku. Jeśli pauzę lub
  przerwanie wywołujesz sam, nic się nie pojawia. Tylko drukarki, które nie podają, kto nacisnął pauzę (większość poza
  Bambu Lab), i tak zgłaszają się po minucie.
- **Zaraz pauza**, na obu: 5 minut przed zatrzymaniem druku na wkładki lub zmianę koloru.
- **Szpuli nie wystarczy** i **Wykryto nową szpulę**, tylko na komputerze

Resztę włączysz w razie potrzeby: **Pierwsza warstwa gotowa**, **Połowa wydruku**, **Stół ostygł** (część da się zdjąć),
**Szpula prawie pusta**, **Zbyt wilgotno w AMS** (od 50%), **Suszenie zakończone** i **Czas na konserwację**.

Poniżej ustawisz:

- **Powiadomienia na tym komputerze:** po wyłączeniu tutaj nie pojawia się żadne. Telefon powiadamia dalej.
- **Także przy zamkniętej aplikacji w telefonie:** Domyślnie wyłączone. Po włączeniu powiadomienia docierają od razu na
  telefon przez wolną aplikację ntfy. Zainstaluj ją, dotknij **+** i wpisz temat, który pokazuje FilMaNH. Wysyłane są
  tylko nazwa drukarki i zdarzenie, przy szpulach także numer i filament, nigdy nazwa wydruku, przez ntfy.sh. Kto zna
  temat, może je czytać; **Nowy temat** odcina mu dostęp. **Własny serwer** pozwala użyć własnego. Dla iPhone’ów
  potrzebuje on \`upstream-base-url: "https://ntfy.sh"\`, inaczej wiadomość dotrze z opóźnieniem.
- **Dźwięki:** dla **Gotowe** i **Błąd**. Przez **Wybierz plik …** ustawisz własny, do 15 sekund.

### Drukarki

![Ustawienia drukarek](images/22-einst-drucker.png)

**Dodawanie:** **Szukaj w sieci** znajduje nowe drukarki. Jeśli któraś jest w innej sieci, wpisz tę sieć obok albo od
razu podaj adres IP drukarki. To samo pole pomaga przy nowym adresie lub nowym kodzie dostępu: przycisk nazywa się
wtedy **Aktualizuj**, a przypisania i historia zostają.

**Dotychczasowe godziny druku:** wpisz wartość z wyświetlacza drukarki. FilMaNH liczy od niej dalej.

**Oświetlenie wnętrza:** **Włącz przy starcie** i **Wyłącz po wydruku**, od razu lub po najwyżej 30 minutach. Po
przerwanym wydruku światło zostaje włączone, żeby było widać, co się stało. Jedno i drugie działa tylko wtedy, gdy
FilMaNH jest uruchomiony.

**Plan druku:** w **Godziny ciszy** nie zaczyna się żaden zaplanowany wydruk, domyślnie od 22 do 7. **Czas na zmianę**
to przerwa między dwoma wydrukami, domyślnie 15 minut.

### Koszty

![Koszty](images/23-einst-kosten.png)

Z tych danych FilMaNH oblicza, ile kosztuje wydruk:

- **Waluta i VAT:** ustawione z góry według twojego kraju. **Brutto** lub **Netto** decyduje, jak ceny są wyświetlane
  i wpisywane.
- **Prąd:** **Cena prądu** za kWh i moc drukarki. Jeśli jej nie podasz, FilMaNH bierze średnią zmierzoną przez Bambu,
  np. 80 W dla A1 mini z PLA. Przy drukarkach bez zmierzonej wartości, na przykład Snapmaker U1, widać **Brak mocy**,
  dopóki jej nie wpiszesz.
- **Zakup drukarek:** cena zakupu podzielona przez **Okres użytkowania**. 799 € na 5000 godzin druku to 0,16 € za
  godzinę. Kwota zawsze liczy się według aktualnej ceny zakupu, także przy starszych wydrukach. Bez **Wliczaj do
  kosztów** jest pomijana.
- **Cena sprzedaży:** stawka godzinowa, **Narzut** i **Dopłata za nieudane wydruki** dla kalkulatora cen. Stawka
  godzinowa dotyczy tylko twojego czasu pracy, nigdy czasu druku.

### Firma i e-mail

Te dwie sekcje należą do sprzedaży i są opisane tam: [Firma](#firma) i [E-mail](#e-mail).

### Śledzenie

![Śledzenie](images/24-einst-erfassung.png)

- Od kiedy szpula liczy się jako **Prawie pusta**
- Czy FilMaNH uczy się z ważeń i sam tworzy szpule Bambu z RFID
- **Przechowuj pliki druku:** plik i obraz lub tylko obraz oraz ile miejsca mogą najwyżej zajmować
- **Pobieraj timelapse:** raz po wydruku. Potem nie potrzebujesz już do tego drukarki.
- **Pobieraj pliki druku ze slicera:** gdy drukujesz z Bambu Studio lub OrcaSlicer na tym komputerze, FilMaNH bierze
  plik od razu stamtąd. Dzięki temu zużycie jest odliczane także wtedy, gdy drukarka go nie udostępnia.
- **Wilgotność w statystykach:** pokazuje tam **Wilgotność i nieudane wydruki**. Pomiary są zapisywane także przy
  wyłączonym przełączniku.
- **Pytaj po wydruku: czy się udał?** Domyślnie włączone.

### Telefon

![Telefon](images/28-einst-iphone.png)

**Pokaż kod QR** paruje telefon: w aplikacji stuknij **Sparuj z komputerem** i zeskanuj kod. Sparować możesz dowolną
liczbę telefonów. W **Sparowane urządzenia** usuniesz każdy z nich.

![Sparuj telefon](images/29-iphone-koppeln.png)

Za pierwszym razem system pyta, czy FilMaNH może przyjmować połączenia. Wybierz **Zezwól**, w Windows dla sieci
prywatnych. Jeśli w Windows mimo to się nie uda, ustawi to **Zezwól** obok **Zapora systemu Windows**.

Połączenie zostaje w twojej sieci i jest szyfrowane. Co potrafią aplikacje, przeczytasz w podręcznikach dla
[iPhone’a](iphone.md) i [Androida](android.md).

### Stacja

![Stacja](images/30-einst-station.png)

[FilMaNH Station](https://github.com/NikolausH76/FilMaNH-Station) to ekran dotykowy obok
drukarek, na życzenie z wagą i drukarką etykiet. Tak ją sparujesz:

1. Włącz **Zezwól na stację**.
2. Na stacji wybierz ten komputer.
3. Oba urządzenia pokazują ten sam sześciocyfrowy kod. Jeśli się zgadza, kliknij **Zezwól**.

![Paruj stację](images/31-station-koppeln.png)

Jeśli stacja nie znajduje komputera z Windows, tu też pomoże **Zezwól** obok **Zapora systemu Windows**. Co potrafi
stacja, przeczytasz w [podręczniku stacji](station.md).

### Stacja jako urządzenie główne

Stacja może też przejąć prowadzenie. Wtedy śledzi wydruki przez całą dobę, a twój komputer może być wyłączony. FilMaNH
na komputerze obsługujesz jak dotąd, a wszystko, co zmienisz, trafia na stację.

**Tak to działa:**

1. Kliknij **Szukaj stacji**, potem **Sparuj** i zatwierdź kod na stacji. Jeśli FilMaNH jej nie znajdzie, wpisz jej
   adres IP. Pokazuje go router.
2. **Przenieś …** wysyła wszystkie dane na stację, tylko filmy timelapse zostają tutaj.
3. Gdy stacja potwierdzi przejęcie, FilMaNH uruchamia się ponownie. Gotowe.

Nowa stacja bez ekranu nazywa się na liście **nowa, bez ekranu**. **Skonfiguruj** paruje ją bez kodu, zobacz [Stacja
bez ekranu](station.md#bez-ekranu).

Potem ustawisz tu też jej Wi-Fi, język i strefę czasową, zaktualizujesz ją lub uruchomisz ponownie.

**Warto wiedzieć:**

- **Sparuj telefony jeszcze raz,** bo teraz rozmawiają ze stacją. FilMaNH pokazuje kod QR tak jak dotąd w
  Ustawienia › **Telefon**. To samo dotyczy przywrócenia danych na komputer.
- **Jeśli stacja jest wyłączona,** ten komputer po około 15 sekundach sam łączy się z drukarkami. Widzisz bieżący
  wydruk i podgląd na żywo. Zużycie jest odliczane dopiero, gdy stacja wróci.
- **Różne wersje** FilMaNH zgłasza u góry okna. Jeśli stacja jest nowsza, **Aktualizuj** prowadzi do aktualizacji
  FilMaNH. Jeśli jest starsza, zaktualizujesz ją w Ustawienia › **Stacja**.
- **Pobierz z powrotem …** znów robi z tego komputera urządzenie główne, ze wszystkimi danymi stacji. Stacja pracuje
  potem dalej razem z nim. **Pobierz z powrotem i rozłącz …** odłącza ją całkowicie.
- **Stacja się zepsuła?** **Kontynuuj bez stacji** bierze ostatni stan, który ten komputer zapisuje co 30 sekund.
  Zdjęcia i timelapse wydruków od przeniesienia zostają na stacji.

### Dane

![Dane](images/25-einst-daten.png)

**Kopia zapasowa:** FilMaNH tworzy ją codziennie i zachowuje ostatnie 14 wersji. **Utwórz kopię teraz** robi ją od
razu, a **Przywróć …** przywraca wybraną wersję.

Kopie zapasowe też leżą w folderze danych, czyli na tym samym dysku. Jeśli się zepsuje, przepadną razem z nim. Dlatego
w **Drugi folder** wybierz inny dysk, pendrive lub folder w chmurze. Jeśli akurat jest niedostępny, FilMaNH skopiuje
brakujące wersje później.

**Co jest w środku:** szpule, odliczenia, wydruki i ustawienia. Zdjęcia, pliki druku i timelapse są na to za duże.
Leżą w folderze, który otwiera **Folder danych**. Przy przenoszeniu na nowy komputer skopiuj go również.

**Gdy coś się zepsuje:** jeśli baza danych jest uszkodzona, FilMaNH naprawia ją przy starcie albo bierze ostatnią
czytelną kopię zapasową. Mówi ci, co się stało. Gdy na dysku zaczyna brakować miejsca, ostrzega na czas.

**Eksport** i **Import:** wszystkie dane jako plik JSON. Import zastępuje bieżące dane, które zostają zachowane jako
kopia zapasowa. **Historia wydruków** zapisuje wszystkie wydruki z kosztami jako CSV.

**Faktury w starych kopiach zapasowych:** jeśli w starej wersji brakuje dokumentów, które wystawiono później, FilMaNH
ostrzega cię przed przywróceniem. Ich numerów nie nada potem drugi raz.

**Ze stacją jako urządzeniem głównym** kopie zapasowe leżą na jej karcie SD i na pendrivie, jeśli jest włożony. Ten
komputer codziennie zachowuje dodatkową kopię. **Przywróć …** i **Import** zastępują wtedy dane na stacji.

### Spoolman

Używasz Spoolmana? Oba programy mogą mieć ten sam stan. W Ustawienia › **Dane** wpisujesz adres, **Sprawdź** pokazuje,
co przejdzie w którą stronę, a **Połącz** zaczyna. Synchronizacja odbywa się co minutę.

- **Nowe szpule** pojawiają się po drugiej stronie, z filamentem i producentem.
- **Zużycie** idzie w obie strony. To, co inne drukarki odliczą w Spoolmanie, w FilMaNH ma oznaczenie **Ze Spoolman**.
- **Lokalizacja, partia, notatka i naklejki NFC** są synchronizowane. Jeśli obie strony zmienią się jednocześnie,
  obowiązuje FilMaNH.
- **Usuwanie:** szpule usunięte w FilMaNH znikają ze Spoolmana tylko wtedy, gdy FilMaNH sam je tam utworzył i nic z
  nich tam nie zużyto. W drugą stronę Spoolman niczego w FilMaNH nie usuwa.
- **Rozłącz** kończy synchronizację. Gdy połączysz się znowu, wszystko zostanie nadrobione.

**Chcesz przenieść się tylko raz?** **Importuj ze Spoolmana** wczytuje szpule z serwera lub z pliku eksportu, bez
stałego połączenia.

Szpule o średnicy innej niż 1,75 mm zawsze zostają w Spoolmanie.

### Aktualizacje i O FilMaNH

![O FilMaNH](images/26-einst-ueber.png)

FilMaNH co godzinę szuka aktualizacji i pobiera je w tle. Instalują się przy następnym uruchomieniu albo od razu przez
**Zainstaluj wersję …**. Co się zmieniło, widać w **Nowości w …**. Jedno i drugie można wyłączyć. Każda aktualizacja
jest przed instalacją sprawdzana pod kątem autentyczności.

**Katalog filamentów** odświeża się sam. **Aktualizuj** od razu pobiera najnowszy.

**Diagnostyka** › **Kopiuj** pomaga nam, gdy coś nie działa, zobacz [Częste pytania](#19-częste-pytania).

**Poleć** kopiuje link do FilMaNH. **Wesprzyj FilMaNH** prowadzi do Ko-fi. FilMaNH pozostaje bezpłatny. Kto ma ochotę,
może postawić kawę.

### Pomoc

Ten podręcznik, z wyszukiwaniem i w twoim języku. **F1** otwiera go z każdego miejsca. W sekcji **Przewodnik**
włączysz wprowadzenie jeszcze raz, w całości lub od wybranego rozdziału.

## 16. Praca w tle

Gdy zamkniesz okno, FilMaNH działa dalej i śledzi twoje wydruki. Poznasz to po ikonie: na Macu jest w prawym górnym
rogu na pasku menu, a w Windows w prawym dolnym rogu obok zegara.

Podczas druku ikona zmienia się w szpulę w kolorze filamentu. Na Macu obok widać postęp, a w Windows pojawia się on po
najechaniu myszą. Jeśli drukuje kilka drukarek, widzisz kilka szpul.

**Nie widać ikony?** Windows 11 chowa nowe ikony za strzałką **^**. Przeciągnij ją stamtąd na pasek zadań.

**Całkowite zamknięcie:** **Zakończ** w menu ikony, na Macu także ⌘Q.

## 17. Klawiatura i skaner

![Polecenia](images/27-befehle.png)

Jedyny skrót, który naprawdę warto zapamiętać: **⌘K** (Mac) lub **Ctrl+K** (Windows). Wpisz, czego szukasz, szpuli,
klienta czy wydruku, albo co chcesz zrobić, np. **Nowe zlecenie**.

| Mac | Windows | Co się dzieje |
|---|---|---|
| ⌘K | Ctrl+K | wyszukiwanie i polecenia |
| F1 | F1 | pomoc |
| ⌘[ lub ⌘← | Alt+← | wstecz, działa też przycisk Wstecz myszy |
| ⌘] | Alt+→ | znów do przodu |
| ⌘F | Ctrl+F | wyszukiwanie, na listach w sprzedaży |
| ⌘N | Ctrl+N | nowy wpis, na listach w sprzedaży |

**Przeciąganie zamiast klikania:** plik druku upuszczony na okno zostaje sprawdzony. Obrazy upuszczone na wydruk lub
projekt stają się zdjęciami. Pliki upuszczone na model zostają dołączone.

**Skaner kodów kreskowych:** gdy zeskanujesz etykietę szpuli lub [artykułu](#stan-magazynowy-i-miejsce), otworzy się
jej strona. EAN nowej rolki otwiera **Nowa szpula**.

## 18. Dane i prywatność

Krótko mówiąc: wszystko zostaje u ciebie. Bez konta, bez chmury.

- **Wszystkie dane są na twoim komputerze,** także pliki druku, zdjęcia i timelapse. Folder otworzysz w Ustawienia ›
  **Dane** › **Folder danych**.
- **Kody dostępu i hasła** do poczty i kamer są w systemowym pęku kluczy.
- **Obraz z kamery** pochodzi bezpośrednio z drukarki lub twojej własnej kamery, tylko gdy na niego patrzysz, i nie jest
  zapisywany.
- **Z drukarki** FilMaNH tylko odczytuje dane. Przełącza oświetlenie wnętrza, w niektórych drukarkach kamerę dla **Na
  żywo**, i usuwa tylko pliki, które wybierzesz w **Pamięć**.
- **Ze slicera** FilMaNH odczytuje tylko pliki druku, które Bambu Studio i OrcaSlicer zapisują podczas drukowania.
  Możesz to wyłączyć w [Śledzenie](#śledzenie).

**W sieci** FilMaNH odpowiada tylko wtedy, gdy masz sparowany telefon lub włączone **Zezwól na stację**. Połączenie
jest szyfrowane, a dane dostają tylko sparowane urządzenia (port 47474 lub jeden z dziewięciu kolejnych).

**Jeśli urządzeniem głównym jest stacja,** dane razem z kodami dostępu są na niej. Ten komputer co 30 sekund pobiera
kopię stanu.

**Z internetem** FilMaNH łączy się tylko po to, aby:

- szukać aktualizacji i je pobierać oraz odświeżać katalog filamentów
- wysyłać e-maile przez twojego dostawcę poczty, jeśli skonfigurujesz skrzynkę
- wysyłać powiadomienia przez ntfy, jeśli to włączysz: tylko nazwę drukarki i zdarzenie, przy szpulach także numer i
  filament
- odczytać stronę z linku do sklepu, gdy go wkleisz
- sprawdzić NIP UE w unijnej usłudze VIES, gdy klikniesz **Sprawdź**
- połączyć się ze Spoolmanem pod podanym przez ciebie adresem

Pełna polityka prywatności: [DATENSCHUTZ.md](../DATENSCHUTZ.md) (po niemiecku i angielsku).

## 19. Częste pytania

### Drukarka i połączenie

**FilMaNH nie znajduje drukarki.** Czy jest włączona i w tej samej sieci? Jeśli jest w innej, wpisz w Ustawienia ›
Drukarki tę sieć lub adres IP drukarki.

**Przy drukarce widać „łączenie …”, choć jest włączona.** Drukarki przyjmują jednocześnie tylko kilka połączeń. Jedno
zajmują też Bambu Studio, OrcaSlicer i Home Assistant, ale aplikacja Bambu na telefon już nie. Zamknij któryś z tych
programów. FilMaNH sam próbuje dalej i nadrabia wydruk.

**„macOS blokuje FilMaNH dostęp do sieci lokalnej”.** W Ustawieniach systemowych włącz FilMaNH w Prywatność i ochrona
› **Sieć lokalna** i uruchom go ponownie. Prowadzi tam przycisk **Otwórz Ustawienia systemowe** w Przeglądzie. Jeśli
jest już włączony, wyłącz go i włącz jeszcze raz.

**Drukarka ma nowy adres IP.** Po kilku minutach FilMaNH sam ją odnajduje. Jeśli nie, kliknij w Ustawienia › Drukarki
**Szukaj w sieci**, a potem **Użyj nowego adresu**.

**„Nieprawidłowy kod dostępu”.** Kod na drukarce się zmienił, np. po zresetowaniu. Otwórz drukarkę na pasku bocznym i
wpisz tam nowy.

**Czy muszę włączyć tryb LAN lub tryb deweloperski?** W Bambu Lab i Snapmaker nie. Anycubic, Elegoo Centauri Carbon 2
i zwykle także Flashforge potrzebują trybu LAN, zobacz [Inne drukarki](#inne-drukarki-eksperymentalne).

**Na żywo nie pokazuje obrazu.** Przy „Wideo przez LAN jest wyłączone w drukarce” włącz w drukarce **LAN Mode
Liveview**. Przy „Kamera zajęta” zamknij inne podglądy na żywo, na przykład w Bambu Studio.

### Stan i koszty

**Stan się nie zgadza.** Wystarczy raz [zważyć](#ważenie) szpulę. FilMaNH uczy się z każdego ważenia i potem liczy
dokładniej.

**„Brak ceny” przy kosztach.** Jedna ze szpul wydruku nie ma ceny. Wpisz ją w Szpula › **Edytuj**, a FilMaNH przeliczy
koszty.

**Komputer był wyłączony podczas wydruku.** Nic nie szkodzi. Przy następnym uruchomieniu FilMaNH nadrobi wydruk i go
odliczy, nawet jeśli drukarka jest już wyłączona.

**Jak uzyskać zdjęcie gotowej części?** Przy wysyłaniu wydruku w Bambu Studio włącz timelapse, ustawia się go dla
każdego wydruku osobno. Możesz też dodać w wydruku własne zdjęcie.

### Jak uzyskać pomoc

**Coś nie działa.** Napisz do nas na GitHubie, najlepiej od razu po tym, jak to się stało:

1. W FilMaNH wybierz Ustawienia › O FilMaNH › **Diagnostyka** › **Kopiuj**.
2. Na GitHubie otwórz formularz [Fehler melden / Report a
   bug](https://github.com/NikolausH76/FilMaNH/issues/new/choose) i wklej tam diagnostykę.

Diagnostyka pokazuje, co ostatnio zgłosiły drukarki i co FilMaNH z tym zrobił. Nie ma w niej numerów seryjnych,
adresów, kodów dostępu ani nazw twoich wydruków.

---

© 2026 N. Hass. FilMaNH jest niezależnym projektem i nie jest powiązany z żadnym producentem drukarek.
`;export{e as default};