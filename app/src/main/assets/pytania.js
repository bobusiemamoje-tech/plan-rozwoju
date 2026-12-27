// Pytania do powtórek: temat → tygodnie → [pytanie, dobra odpowiedź, zła, zła, wyjaśnienie].
// Nie zmieniaj kolejności pytań, bo od niej zależą zapisane wyniki. Nowe dopisuj na końcu tygodnia.
const PYT={
ai:[[
['Dlaczego model bez kontekstu często odpowiada ogólnikami?','Nie zna Twojej sytuacji i zgaduje','Ma za mało pamięci w telefonie','Celowo ukrywa część odpowiedzi','Model przewiduje pasujący ciąg dalszy. Czego nie podasz, tego się domyśla.'],
['Co najlepiej pokaże modelowi oczekiwany styl?','Jeden lub dwa przykłady wyniku','Słowo „profesjonalnie”','Powtórzenie prośby trzy razy','Przykład jest konkretny, a przymiotnik każdy rozumie inaczej.'],
['Jak najlepiej zlecić duże zadanie?','Plan, potem części, na końcu sprawdzenie','Wszystko w jednym długim poleceniu','Każde zdanie w osobnej rozmowie','Po każdym etapie możesz zawrócić, zanim błąd się rozrośnie.'],
['Odpowiedź jest zła. Co da Ci najwięcej na przyszłość?','Poprawienie polecenia','Poprawienie tylko odpowiedzi','Zmiana języka na angielski','Dobre polecenie wykorzystasz ponownie.']],[
['Czym jest halucynacja modelu?','Zmyśloną informacją podaną pewnym tonem','Zbyt długą odpowiedzią','Brakiem odpowiedzi na pytanie','Pewny ton nie świadczy o prawdziwości.'],
['Jak bezpiecznie policzyć z AI sumę z tabeli?','Poprosić o formułę lub kod i je uruchomić','Poprosić o wynik i przepisać go','Zapytać dwa razy i wziąć średnią','Formułę da się sprawdzić, samej liczby nie.'],
['Które zadanie najbardziej wymaga kontroli człowieka?','Drogi błąd, trudny do zauważenia','Tani błąd, widoczny od razu','Zadanie z długim tekstem','Liczy się koszt błędu i to, jak łatwo go zauważyć.'],
['Chcesz użyć maila klienta w niezatwierdzonym narzędziu. Co robisz?','Usuwam dane i nazwy albo rezygnuję','Wklejam całość, bo to tylko mail','Wklejam, ale proszę o poufność','Prośba o poufność nie zastępuje zgody firmy.']]],
copilot:[[
['Jakie cztery części ma dobre polecenie dla Copilota?','Cel, kontekst, źródło, oczekiwania','Temat, data, podpis, załącznik','Pytanie, odpowiedź, ocena, wynik','Najczęściej brakuje źródła, czyli wskazania pliku lub spotkania.'],
['Skąd Copilot bierze dane firmowe?','Zwykle z tego, do czego masz dostęp','Ze wszystkich plików w firmie','Tylko z otwartego okna przeglądarki','Dlatego porządek w udostępnianiu plików ma znaczenie.'],
['Co sprawdzić w streszczeniu spotkania w pierwszej kolejności?','Decyzje, daty i przypisane osoby','Ortografię i długość zdań','Kolejność zabierania głosu','Propozycja bywa opisana jako decyzja.'],
['Jak poprawiać dokument z Copilotem?','Krótkimi poleceniami, po jednej zmianie','Jednym poleceniem na wszystko','Usuwając go i pisząc od nowa','Małe zmiany łatwo ocenić i cofnąć.']],[
['Jakie dane w Excelu najlepiej rozumie Copilot?','Jeden nagłówek i jeden typ w kolumnie','Scalone komórki z kolorami','Kilka tabel obok siebie','Scalone komórki i puste wiersze psują analizę.'],
['O co prosić w Excelu zamiast o samą liczbę?','O formułę lub tabelę przestawną','O dłuższe wyjaśnienie','O kolorowy wykres','Formułę sprawdzisz i użyjesz ponownie.'],
['Sprzedaż spadła z 1200 do 700. O ile procent?','O około 42%','O około 58%','O około 71%','(700 − 1200) / 1200 = −0,417.'],
['Co podać Copilotowi przed tworzeniem prezentacji?','Odbiorcę, główny wniosek i liczbę slajdów','Tylko temat w jednym słowie','Nazwę kroju pisma','Bez planu dostaniesz poprawne, ale ogólne slajdy.']]],
agenci:[[
['Kiedy opłaca się zbudować asystenta?','Gdy to samo zadanie wraca regularnie','Gdy zadanie jest jednorazowe','Gdy nikt nie umie ocenić wyniku','Powtarzalność i łatwe sprawdzenie to dwa najważniejsze kryteria.'],
['Co powinien zrobić asystent, gdy brakuje danych?','Zapytać o nie','Wpisać najbardziej typowe','Pominąć je bez informacji','Trzeba to napisać w instrukcji wprost.'],
['Który zapis formatu jest najlepszy?','Do 120 słów, 3 punkty','Krótko i na temat','Ładnie i czytelnie','Da się go ocenić bez dyskusji.'],
['Kiedy przygotować pytania testowe?','Przed budową asystenta','Po miesiącu używania','Dopiero po skardze','Bez nich nie ocenisz, czy zmiana instrukcji pomogła.']],[
['Gdzie działa instrukcja projektu w Claude?','Tylko w rozmowach tego projektu','We wszystkich rozmowach na koncie','Tylko w pierwszej rozmowie','Do stałych zasad na całym koncie służą instrukcje ogólne.'],
['Zawsze chcesz raport w tym samym układzie, w różnych rozmowach. Co wybierasz?','Skill','Projekt','Dłuższą rozmowę','Skill to procedura, a projekt to stały kontekst.'],
['Claude nie używa Twojego skilla. Co poprawić najpierw?','Opis, kiedy go użyć','Nazwę pliku z danymi','Długość rozmowy','Na podstawie opisu Claude rozpoznaje, że skill pasuje.'],
['W wiedzy projektu są dwie wersje regulaminu. Czym to grozi?','Sprzecznymi odpowiedziami','Usunięciem projektu','Wolniejszym internetem','Zostaw tylko aktualne, potrzebne pliki.']],[
['Do czego służy Agent Builder?','Do budowy agenta bez programowania','Do pisania kodu w Pythonie','Do projektowania slajdów','Opisujesz agenta słowami albo wypełniasz pola.'],
['Kiedy sięgnąć po Copilot Studio?','Przy rozbudowanych procesach i działaniach','Przy krótkim streszczeniu maila','Przy poprawianiu literówek','To osobne, większe narzędzie.'],
['Jak uczciwie porównać dwóch asystentów?','Te same pytania i te same dane','Różne pytania dla każdego','Tylko najłatwiejsze pytanie','Inaczej porównujesz pytania, a nie asystentów.'],
['Co sprawdzić przed udostępnieniem agenta?','Kto zobaczy pliki z wiedzą','Kolor ikony agenta','Liczbę liter w nazwie','Udostępnienie może ujawnić treść plików.']]],
sql:[[
['Która część zapytania wybiera wiersze?','WHERE','SELECT','FROM','SELECT wybiera kolumny, a FROM tabelę.'],
['Jak znaleźć wiersze z pustą wartością?','kolumna IS NULL','kolumna = NULL','kolumna = 0','Porównanie = NULL nigdy nie jest prawdą.'],
['Co gwarantuje kolejność wyników?','ORDER BY','WHERE','Kolejność dodania wierszy','Bez ORDER BY kolejność może się zmienić.'],
['Jak pokazać tylko 3 pierwsze wiersze w SQLite?','LIMIT 3','FIRST = 3','WHERE 3','LIMIT stoi na końcu zapytania, po ORDER BY.']],[
['Czym różni się HAVING od WHERE?','Filtruje gotowe grupy','Filtruje przed grupowaniem','Sortuje wyniki','WHERE działa na wierszach, HAVING na grupach.'],
['Co zrobi COUNT(kolumna) z wartościami NULL?','Pominie je','Policzy je','Zgłosi błąd','COUNT(*) liczy wszystkie wiersze.'],
['Zapytanie ma GROUP BY region. Co może stać w SELECT?','region i funkcje agregujące','Dowolna kolumna','Tylko COUNT(*)','Pozostałe kolumny nie mają jednej wartości dla grupy.'],
['Do czego służy CASE WHEN?','Do tworzenia własnych kategorii','Do łączenia tabel','Do usuwania wierszy','Działa podobnie jak JEŻELI w Excelu.']],[
['Które złączenie zostawia wszystkie wiersze z lewej tabeli?','LEFT JOIN','INNER JOIN','Samo JOIN','Braki z prawej tabeli to NULL.'],
['Po JOIN suma jest dwa razy za duża. Najbardziej prawdopodobna przyczyna?','Klucz powtarza się w drugiej tabeli','Brakuje ORDER BY','Tabela ma za mało kolumn','Każdy powtórzony klucz powiela wiersze.'],
['Co zwróci COALESCE(NULL, 0)?','0','NULL','Błąd','Zwraca pierwszą wartość, która nie jest NULL.'],
['Jak znaleźć regiony bez sprzedaży?','LEFT JOIN i warunek IS NULL','INNER JOIN i ORDER BY','JOIN i LIMIT 0','Niedopasowane wiersze mają NULL po prawej stronie.']],[
['Co robi WITH nazwa AS (...)?','Tworzy krok pośredni zapytania','Zapisuje tabelę na stałe','Usuwa duplikaty','CTE istnieje tylko w tym zapytaniu.'],
['Czym funkcja okna różni się od GROUP BY?','Nie skleja wierszy','Działa tylko na datach','Usuwa puste wartości','Każdy wiersz zostaje i dostaje wynik dla swojej grupy.'],
['Która funkcja pobiera wartość z poprzedniego wiersza?','LAG()','RANK()','SUM()','Przydaje się do zmian miesiąc do miesiąca.'],
['Co zrobić przed DELETE?','Uruchomić SELECT z tym samym WHERE','Uruchomić DELETE bez WHERE','Posortować tabelę','DELETE bez WHERE czyści całą tabelę.']]],
pbi:[[
['Co robi Power Query po odświeżeniu danych?','Powtarza zapisane kroki','Usuwa wszystkie kroki','Pyta o każdy krok','Dlatego czyszczenie robisz tylko raz.'],
['Co ustawić najpierw po wczytaniu pliku?','Typy kolumn','Kolory wykresów','Tytuł raportu','Zły typ to najczęstsza przyczyna błędów.'],
['Jaka jest właściwa kolejność pracy?','Dane, czyszczenie, model, miary, raport','Raport, miary, model, dane','Model, raport, czyszczenie, dane','Raport na brudnych danych trzeba robić od nowa.'],
['Po dopisaniu wiersza w pliku wykres się nie zmienił. Co sprawdzasz?','Czy odświeżono dane i ścieżkę pliku','Czy wykres ma legendę','Czy plik ma ładną nazwę','Power BI czyta plik z zapamiętanego miejsca.']],[
['Co jest w środku schematu gwiazdy?','Tabela faktów','Tabela dat','Lista użytkowników','Wokół niej są wymiary: kto, co, gdzie, kiedy.'],
['Jaki musi być klucz w tabeli wymiaru?','Unikatowy','Zawsze liczbowy','Posortowany malejąco','Bez tego nie powstanie relacja jeden do wielu.'],
['Miesiące układają się alfabetycznie. Co robisz?','Sortuję kolumnę według numeru miesiąca','Zmieniam nazwy na angielskie','Usuwam tabelę dat','Nazwa miesiąca to tekst, więc sortuje się od A do Z.'],
['Po co osobna tabela dat?','Do porównań okresów','Do szybszego zapisu pliku','Do kolorowania wykresów','Powinna mieć każdy dzień, bez przerw.']],[
['Kiedy liczy się miara?','Na wykresie, dla aktualnych filtrów','Raz, przy zapisie pliku','Tylko po kliknięciu wiersza','Kolumna obliczeniowa jest zapisana w modelu.'],
['Która funkcja zmienia kontekst filtra?','CALCULATE','SUMX','DIVIDE','To najważniejsza funkcja DAX.'],
['Dlaczego DIVIDE zamiast znaku /?','Bezpiecznie dzieli przez zero','Liczy szybciej na telefonie','Zaokrągla do całości','Zamiast błędu dostajesz puste pole.'],
['Sprzedaż 4200 w 8 transakcjach. Średnia?','525','420','336','4200 / 8 = 525.']],[
['Od czego zacząć projekt raportu?','Od pytania odbiorcy','Od wyboru kolorów','Od liczby stron','Raport ma pomóc w decyzji.'],
['Jaki wykres najlepiej pokaże trend?','Liniowy','Kołowy','Tabela z kolorami','Słupki służą do porównań, linia do czasu.'],
['Który tytuł wykresu jest najlepszy?','Marzec spadł o 42%','Sprzedaż miesięczna','Wykres 1','Tytuł powinien podawać wniosek.'],
['Ile elementów zmieścić na stronie raportu?','Najwyżej 5–6','Około 15','Ile się zmieści','Więcej rozprasza i ukrywa wniosek.']]],
automate:[[
['Z czego składa się przepływ?','Z wyzwalacza i akcji','Z tabeli i wykresu','Z dwóch wyzwalaczy','Wyzwalacz jest jeden, akcji może być wiele.'],
['Jaki przepływ uruchomi się w każdy poniedziałek o 8:00?','Zaplanowany','Błyskawiczny','Automatyczny na zdarzenie','Błyskawiczny czeka na kliknięcie.'],
['Przepływ nie zadziałał. Gdzie szukasz przyczyny?','W historii uruchomień','W ustawieniach telefonu','W koszu OneDrive','Znajdź pierwszy czerwony krok.'],
['Dlaczego utcNow() może pokazać wczorajszą datę?','Podaje czas uniwersalny, nie polski','Zaokrągla do pełnego dnia','Bierze datę pliku','Zamień strefę przez convertTimeZone.']],[
['Przepływ nie widzi danych w Excelu. Co sprawdzasz najpierw?','Czy zakres jest tabelą (Ctrl+T)','Czy arkusz ma kolor','Czy plik ma hasło w nazwie','Przepływ czyta tabele, a nie luźne komórki.'],
['Gdzie koniecznie dodać zatwierdzenie?','Przy pieniądzach i mailach do klientów','Przy kopiowaniu własnych notatek','Przy każdym kroku','Zatrzymuje przepływ do decyzji człowieka.'],
['Czym grozi przepływ, który zmienia plik będący jego wyzwalaczem?','Zapętleniem','Utratą konta','Zmianą języka','Każda zmiana uruchamia go od nowa.'],
['Po co krok uruchamiany przy niepowodzeniu?','Żeby ktoś dowiedział się o błędzie','Żeby przepływ działał szybciej','Żeby ukryć błąd','Cichy błąd jest gorszy niż brak automatyzacji.']]],
py:[[
['Co wypisze print("5" + "3")?','53','8','Błąd','To teksty, więc znak + je łączy.'],
['Co zwraca input()?','Zawsze tekst','Zawsze liczbę','Typ zależny od wpisu','Do obliczeń użyj int() lub float().'],
['Czym różni się = od ==?','= przypisuje, == porównuje','= porównuje, == przypisuje','Niczym','Pomyłka w warunku kończy się błędem składni.'],
['Skąd zacząć czytanie komunikatu o błędzie?','Od ostatniego wiersza','Od pierwszego wiersza','Od środka','Na końcu jest rodzaj błędu i przyczyna.']],[
['Co decyduje, że kod należy do pętli?','Wcięcie','Średnik','Kolor w edytorze','Zmiana wcięcia zmienia działanie programu.'],
['Jakie liczby daje range(1, 5)?','1, 2, 3, 4','1, 2, 3, 4, 5','0, 1, 2, 3, 4, 5','Ostatnia liczba nie jest wliczana.'],
['Do czego służy return?','Oddaje wynik funkcji','Wypisuje tekst na ekranie','Powtarza pętlę','print tylko pokazuje wartość, nie zwraca jej.'],
['Kiedy zrobić z kodu funkcję?','Gdy kopiujesz go trzeci raz','Gdy ma jedną linijkę','Gdy nie działa','Poprawkę zrobisz wtedy w jednym miejscu.']],[
['Jak pobrać pierwszy element listy?','ceny[0]','ceny[1]','ceny.first','Numerowanie zaczyna się od zera.'],
['Co daje with open(...)?','Plik zamknie się sam','Plik otworzy się szybciej','Plik zostanie usunięty','Dzieje się tak nawet wtedy, gdy wystąpi błąd.'],
['Polskie znaki w pliku są zepsute. Co dodajesz?','encoding="utf-8"','lang="pl"','mode="polski"','Kodowanie musi zgadzać się z plikiem.'],
['Co zwróci sumy.get("X", 0), gdy nie ma klucza X?','0','Błąd KeyError','None','Druga wartość to wynik domyślny.']],[
['Od czego zacząć pracę z nową tabelą w pandas?','df.head() i df.info()','df.delete()','df.plot()','Najpierw zobacz dane i typy kolumn.'],
['Jaki znak łączy dwa warunki filtra w pandas?','&','and','+','Każdy warunek daj w nawias.'],
['Co jest odpowiednikiem prostej tabeli przestawnej?','groupby i sum','head i tail','rename i drop','groupby dzieli na grupy, sum je podsumowuje.'],
['Jak policzyć braki w kolumnach?','df.isna().sum()','df.zero()','df.count(0)','Zrób to, zanim zaczniesz liczyć wyniki.']],[
['Jak zapisać kilka arkuszy w jednym pliku?','Przez ExcelWriter','Kilka razy to_excel do tej samej nazwy','Przez savefig','Kolejne to_excel nadpisałoby plik.'],
['Gdzie zapisywać wynik skryptu?','W nowym pliku','W pliku źródłowym','Tylko na ekranie','Nadpisanego źródła nie odzyskasz.'],
['Która funkcja łączy tabele jedna pod drugą?','pd.concat','pd.split','pd.sort','Przydaje się do wielu plików CSV z folderu.'],
['Co robi savefig?','Zapisuje wykres do pliku','Zapisuje tabelę w Excelu','Wczytuje obrazek','Obraz wstawisz do maila lub prezentacji.']],[
['Od czego zacząć automatyzację?','Od opisu wejścia, kroków i wyniku','Od obsługi wszystkich wyjątków','Od wyboru nazwy pliku','Potem zrób najprostszą działającą wersję.'],
['Jak używać try / except?','Do błędów, które przewidujesz','Do ukrycia każdego błędu','Do przyspieszenia kodu','Ukryte błędy dają ciche, złe wyniki.'],
['Jak sprawdzić, że skrypt liczy dobrze?','Porównać z raportem zrobionym ręcznie','Uruchomić go dwa razy','Sprawdzić, czy nie ma błędu','Brak błędu nie oznacza dobrego wyniku.'],
['AI napisało fragment skryptu. Kiedy go używasz?','Gdy umiem wyjaśnić każdy wiersz','Gdy wygląda profesjonalnie','Od razu, na oryginalnych danych','Za wynik odpowiadasz Ty.']]],
pm:[[
['Czym projekt różni się od procesu?','Ma koniec i unikatowy wynik','Jest zawsze droższy','Powtarza się co miesiąc','Powtarzalna praca to proces.'],
['Co najlepiej chroni przed rozrastaniem się zakresu?','Lista tego, czego projekt nie obejmuje','Większy zespół','Częstsze spotkania','Spisz ją na początku i uzgodnij.'],
['Zakres rośnie, a termin i budżet zostają. Co ucierpi?','Jakość','Nic','Cel projektu z definicji','Czas, koszt i zakres są powiązane.'],
['Jak traktować osobę z dużym wpływem i dużym zainteresowaniem?','Ściśle współpracować','Tylko informować','Obserwować','Angażuj ją od początku.']],[
['Co wyznacza ścieżka krytyczna?','Najkrótszy możliwy czas projektu','Najdroższe zadania','Zadania najtrudniejsze','Jej opóźnienie przesuwa koniec projektu.'],
['Szacunek: 2, 4 i 12 dni. Ile wychodzi ze wzoru trzypunktowego?','5 dni','6 dni','4 dni','(2 + 4 × 4 + 12) / 6 = 5.'],
['Ilu właścicieli powinno mieć zadanie?','Jednego','Dwóch','Cały zespół','Wspólna odpowiedzialność często oznacza niczyją.'],
['Zadanie ma 3 dni zapasu i spóźni się o 2. Co z terminem projektu?','Nie zmieni się','Przesunie się o 2 dni','Przesunie się o 3 dni','Zapas pochłonie to opóźnienie.']],[
['Jak zapisać ryzyko?','Przyczyna, zdarzenie, skutek','Nazwa i kolor','Data i podpis','Taki zapis podpowiada, jak zareagować.'],
['CPI wynosi 0,89. Co to znaczy?','Praca kosztuje więcej, niż zakładano','Projekt wyprzedza plan','Zostało 89% budżetu','Poniżej 1 oznacza problem.'],
['Od czego zacząć status projektu?','Od wniosku','Od historii prac','Od listy obecnych','Czytelnik od razu wie, czy ma działać.'],
['Ubezpieczenie to która reakcja na ryzyko?','Przeniesienie','Unikanie','Akceptacja','Skutek finansowy przejmuje ktoś inny.']],[
['Kiedy lepiej pasuje podejście kaskadowe?','Przy stabilnych wymaganiach i drogich zmianach','Przy niejasnych potrzebach','Przy stałym napływie zgłoszeń','Na przykład przy budowie magazynu.'],
['Ile najwyżej trwa sprint?','Miesiąc','Tydzień','Kwartał','Tak określa go Scrum Guide.'],
['Główna zasada Kanbanu to pokazywać pracę i…','ograniczać zadania w toku','planować cały rok','mianować Scrum Mastera','Mniej rozpoczętych zadań to szybsze kończenie.'],
['Czym powinna kończyć się retrospektywa?','Jedną konkretną zmianą','Oceną pracowników','Nowym budżetem','Bez zmiany to tylko rozmowa.']],[
['30% szans na koszt 20 000 zł. Jaka jest wartość oczekiwana?','6000 zł','14 000 zł','20 000 zł','0,3 × 20 000 = 6000.'],
['Klient prosi o małą zmianę. Co robisz najpierw?','Opisuję wpływ na czas i koszt','Zgadzam się od razu','Odmawiam bez analizy','Decyzja zapada po poznaniu skutków.'],
['Budżet 10 000 zł, CPI 0,8. Prognoza końcowego kosztu?','12 500 zł','8000 zł','10 800 zł','10 000 / 0,8 = 12 500.'],
['Po co rejestr drobnych zmian?','Bo sumują się w duże opóźnienie','Bo wymaga go Excel','Żeby wydłużyć projekt','Pojedynczo wydają się niewinne.']],[
['Co AI robi w projekcie najlepiej?','Pierwsze wersje list i dokumentów','Ostateczne decyzje','Ocenę pracowników','Decyzje zostają po Twojej stronie.'],
['AI podało czas wykonania zadania. Co dalej?','Potwierdzam z wykonawcą','Wpisuję do harmonogramu','Dodaję 10% i wpisuję','AI nie zna Twojego zespołu.'],
['Które polecenie najlepiej sprawdzi plan?','Wskaż braki i co może się nie udać','Napisz, że plan jest dobry','Skróć plan o połowę','Rola sceptyka ujawnia luki.'],
['Co sprawdzić w protokole napisanym przez AI?','Czy każda decyzja naprawdę zapadła','Czy jest dłuższy od notatek','Czy ma ładne nagłówki','Sprawdź też właścicieli i daty.']]]
};
