// Treść planu: tematy, tygodnie, lekcje, ćwiczenia. Nie zmieniaj id tematów ani kolejności tygodni i ćwiczeń, bo od nich zależą zapisane postępy.
// c = numer koloru tematu w styl.css
const BASE=[
 {
  "id": "ai",
  "name": "AI w praktyce",
  "c": 0,
  "weeks": [
   {
    "t": "Dobre polecenia (prompty)",
    "goal": "Piszesz polecenie, po którym nie trzeba poprawiać odpowiedzi pięć razy.",
    "learn": [
     "Model językowy przewiduje najbardziej pasujący ciąg dalszy. Nie zna Twojej sytuacji, więc bez kontekstu zgaduje.",
     "Dobre polecenie ma cztery części: kontekst (kto, dla kogo), zadanie (jeden konkretny czasownik), dane i format wyniku (długość, układ, ton).",
     "Jeden lub dwa przykłady oczekiwanego wyniku działają lepiej niż długi opis stylu.",
     "Duże zadanie podziel: najpierw plan, potem części, na końcu sprawdzenie. Po każdym kroku możesz zawrócić.",
     "Popraw polecenie, a nie tylko odpowiedź. Dobre polecenie wykorzystasz ponownie."
    ],
    "code": "Kontekst: Prowadzę zespół 6 osób, piszę do zarządu.\nZadanie: Streść poniższe notatki ze spotkania.\nFormat: 3 punkty, każdy do 15 słów,\n        potem lista decyzji: kto, co, do kiedy.\nJeśli czegoś brakuje, napisz „brak danych”, nie zgaduj.\nNotatki: \"\"\"...\"\"\"",
    "ex": [
     [
      "Przerób polecenie „Napisz maila do klienta o opóźnieniu” tak, by miało kontekst, zadanie, dane i format. Porównaj obie odpowiedzi.",
      "Przykład: „Jestem opiekunem klienta w firmie szkoleniowej. Napisz maila do stałego klienta: dostawa materiałów przesunie się z 10 na 14 stycznia z winy drukarni. Do 120 słów, spokojny ton, na początku nowa data, na końcu propozycja wersji PDF już dziś”.\n\nSprawdź, czy odpowiedź nie dodała obietnic, których nie podałeś."
     ],
     [
      "Wybierz tekst z pracy (bez danych poufnych) i poproś o streszczenie w trzech formatach: punkty, tabela, jedno zdanie. Który od razu nadaje się do użycia?",
      "Punkty sprawdzają się przy decyzjach, tabela przy porównaniach, jedno zdanie jako temat wiadomości. Jeśli żaden wynik nie pasuje, zwykle brakuje informacji, kto będzie to czytał."
     ],
     [
      "Zapisz 3 własne szablony poleceń do zadań, które robisz co tydzień.",
      "Dobry szablon ma stałą część (kontekst, format) i oznaczone miejsce na dane, np. \"\"\"tu wklej\"\"\". Przetestuj każdy na dwóch różnych przykładach."
     ]
    ],
    "links": [
     [
      "PARP: prompty i asystenci AI (PDF, po polsku)",
      "https://redakcja.parp.gov.pl/attachments/article/88846/PARP_prompt_web_01072025.pdf"
     ],
     [
      "Google: strategie projektowania promptów (po polsku)",
      "https://ai.google.dev/gemini-api/docs/prompting-strategies?hl=pl"
     ],
     [
      "OpenAI: dobre praktyki poleceń (po polsku)",
      "https://help.openai.com/pl-pl/articles/10032626-prompt-engineering-best-practices-for-chatgpt"
     ]
    ]
   },
   {
    "t": "Dane, weryfikacja i bezpieczeństwo",
    "goal": "Używasz AI w pracy, ale wiesz, co sprawdzić i czego nie wklejać.",
    "learn": [
     "Halucynacja to zmyślona informacja podana pewnym tonem. Najczęściej dotyczy liczb, cytatów, przepisów i źródeł.",
     "Proś o wskazanie fragmentu, z którego pochodzi odpowiedź, i sam otwórz to źródło.",
     "Obliczenia sprawdzaj w Excelu albo Pythonie. Poproś AI o formułę lub kod, a nie tylko o wynik.",
     "Nie wklejaj danych osobowych, haseł, umów ani danych klientów do narzędzia, którego firma nie zatwierdziła. Najpierw usuń nazwy i identyfikatory.",
     "Oceń zadanie dwoma pytaniami: ile kosztuje błąd i jak łatwo go zauważyć? Drogi i trudny do zauważenia błąd wymaga kontroli człowieka."
    ],
    "ex": [
     [
      "Wklej do AI dane z sekcji „Dane do ćwiczeń” i zapytaj o łączną wartość sprzedaży (ilość × cena) oraz najlepszy region. Sprawdź wynik samodzielnie.",
      "Łącznie 4200. Północ 1600, Południe 1300, Zachód 1300.\nProdukty: Kurs 2800, Książka 1400."
     ],
     [
      "Zapytaj AI o temat, na którym znasz się bardzo dobrze. Znajdź przynajmniej jedną nieścisłość lub brak.",
      "Zwróć uwagę na daty, nazwy, wyjątki od reguł i nadmierną pewność. Zapisz, jakiego typu błąd znalazłeś: właśnie to warto sprawdzać w innych tematach."
     ],
     [
      "Projekt tygodnia: usprawnij z AI 3 swoje zadania. Dla każdego zapisz czas przed, czas po i sposób sprawdzenia wyniku.",
      "Do czasu „po” dolicz sprawdzanie i poprawki. Jeśli zysk znika, zadanie słabo się nadaje albo polecenie wymaga dopracowania."
     ]
    ],
    "links": [
     [
      "Przewodnik po darmowych kursach AI Microsoftu (po polsku)",
      "https://pasqualepillitteri.it/pl/news/25080/darmowe-kursy-ai-microsoft-certyfikaty-learn"
     ],
     [
      "Google „Umiejętności Jutra 3.0”: sprawdź, czy trwają zapisy",
      "https://blog.google/intl/pl-pl/nowosci-firmie/programy-inicjatywy/startuje-nowa-edycja-umiejetnosci-jutra/"
     ]
    ]
   }
  ]
 },
 {
  "id": "copilot",
  "name": "Microsoft Copilot",
  "c": 5,
  "weeks": [
   {
    "t": "Copilot na co dzień: czat, Word, Outlook, Teams",
    "goal": "Zlecasz Copilotowi teksty, streszczenia i przygotowanie do spotkań, a potem umiesz je sprawdzić.",
    "learn": [
     "Copilot Chat odpowiada w oknie czatu. Copilot w Wordzie, Excelu czy Teams pracuje na otwartym pliku lub spotkaniu. Zakres funkcji zależy od licencji, więc najpierw sprawdź, co masz w pracy.",
     "Rozróżniaj źródło odpowiedzi: internet albo dane firmowe (pliki, maile, czaty). W poleceniu wskaż konkretny plik lub spotkanie.",
     "Dobre polecenie dla Copilota ma cztery części: cel, kontekst, źródło i oczekiwania co do wyniku.",
     "Copilot widzi zwykle to, do czego sam masz dostęp. Źle udostępniony plik może więc pojawić się w cudzej odpowiedzi.",
     "Streszczenie spotkania sprawdź z notatkami: szczególnie decyzje, daty i przypisane osoby."
    ],
    "code": "Cel: Przygotuj szkic odpowiedzi do klienta.\nKontekst: Klient pyta o opóźnienie wdrożenia o tydzień.\nŹródło: Użyj pliku „Harmonogram wdrożenia” i ostatniego\n        maila od klienta.\nOczekiwania: Do 120 słów, spokojny ton, na początku nowa\n        data, na końcu jedno pytanie do klienta.",
    "ex": [
     [
      "Weź długi wątek mailowy i poproś o: decyzje, otwarte pytania i zadania z terminami. Sprawdź każdy punkt w oryginale.",
      "Polecenie: „Z tego wątku wypisz: 1) podjęte decyzje, 2) otwarte pytania, 3) zadania: kto, co, do kiedy. Przy każdym punkcie podaj, z której wiadomości pochodzi. Jeśli terminu nie ma, napisz »brak«”.\n\nNajczęstsze błędy: propozycja uznana za decyzję i termin, którego nikt nie potwierdził."
     ],
     [
      "W Wordzie stwórz szkic jednostronicowej notatki, a potem popraw go trzema krótkimi poleceniami.",
      "Przykład kolejnych poleceń: „Skróć o połowę”, „Przenieś wniosek na początek”, „Zamień drugi akapit w tabelę: problem, skutek, rozwiązanie”. Małe poprawki łatwiej kontrolować niż jedno duże polecenie."
     ],
     [
      "Przygotuj się z Copilotem do prawdziwego spotkania: cel, 3 pytania, możliwe zastrzeżenia.",
      "Dobry wynik opiera się na wskazanych materiałach, a nie na ogólnikach. Jeśli pytania pasowałyby do każdego spotkania, dodaj źródło i napisz, kim są uczestnicy."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: skuteczne polecenia dla Copilota (po angielsku)",
      "https://learn.microsoft.com/en-us/training/paths/craft-effective-prompts-copilot-microsoft-365"
     ],
     [
      "Microsoft: szkolenie Copilot z gotowymi poleceniami (po angielsku)",
      "https://www.microsoft.com/en-gb/microsoft-365-copilot/learn-copilot-today"
     ]
    ]
   },
   {
    "t": "Copilot w Excelu i PowerPoincie",
    "goal": "Analizujesz dane i tworzysz prezentację, zachowując kontrolę nad liczbami.",
    "learn": [
     "Copilot w Excelu działa najlepiej na uporządkowanych danych: jeden nagłówek, jeden typ danych w kolumnie, bez scalonych komórek i pustych wierszy.",
     "Proś o formułę lub tabelę przestawną, a nie o samą liczbę. Formułę można sprawdzić i użyć ponownie.",
     "Zanim zaufasz wynikowi, porównaj jedną sumę policzoną ręcznie.",
     "Do prezentacji podaj gotowy plan: odbiorca, główny wniosek, liczba slajdów. Bez tego dostaniesz poprawne, ale ogólne slajdy.",
     "Każda liczba na slajdzie musi mieć źródło, które umiesz wskazać."
    ],
    "code": "W tej tabeli dodaj kolumnę „Wartość” = Ilość × Cena.\nPotem zrób tabelę przestawną: region w wierszach,\nsuma wartości, sortowanie malejąco.\nPokaż użytą formułę i napisz, które wiersze pominięto.",
    "ex": [
     [
      "Wczytaj plik sprzedaz.csv (ekran z danymi) do Excela i poproś Copilota o sprzedaż według regionów i produktów. Sprawdź wynik.",
      "Razem 4200. Północ 1600, Południe 1300, Zachód 1300. Kurs 2800, Książka 1400.\n\nFormuła kolumny: =[@ilosc]*[@cena]. Jeśli kolumny się nie rozdzieliły, użyj Dane → Z pliku tekstowego/CSV z przecinkiem jako separatorem."
     ],
     [
      "Zapytaj: „Który miesiąc był najsłabszy i o ile procent spadł?”. Policz to samodzielnie.",
      "Marzec: 700 wobec 1200 w lutym, czyli spadek o 41,7%.\n(700 − 1200) / 1200 = −0,417."
     ],
     [
      "Projekt modułu: z tych danych lub własnych przygotuj 4 slajdy dla przełożonego.",
      "Układ: 1) wniosek i decyzja, 2) trend miesięczny, 3) regiony i produkty, 4) propozycja działania. Usuń slajd, który nie wspiera wniosku. Porównaj każdą liczbę z Excelem."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: Copilot w PowerPoincie, Wordzie, Excelu i Teams (po angielsku)",
      "https://learn.microsoft.com/training/paths/draft-analyze-present-microsoft-365-copilot"
     ],
     [
      "Microsoft Learn: Copilot w codziennej pracy (po angielsku)",
      "https://learn.microsoft.com/training/paths/optimize-business-processes-with-ai"
     ]
    ]
   }
  ]
 },
 {
  "id": "agenci",
  "name": "Asystenci w Claude i Copilocie",
  "c": 6,
  "weeks": [
   {
    "t": "Projekt asystenta i instrukcja",
    "goal": "Wybierasz dobre zadanie dla asystenta i piszesz instrukcję, która działa powtarzalnie.",
    "learn": [
     "Asystent to stała instrukcja, wiedza (pliki) i czasem narzędzia. Opłaca się, gdy to samo zadanie wraca co tydzień i ma podobny przebieg.",
     "Jeden asystent, jedno zadanie. „Pomocnik do wszystkiego” daje przeciętne odpowiedzi.",
     "Instrukcja ma pięć części: rola i odbiorca, kroki, format wyniku, granice, przykład.",
     "Napisz wprost, co ma zrobić, gdy brakuje danych: zapytać, a nie zgadywać.",
     "Zanim zbudujesz asystenta, przygotuj 5 pytań testowych z oczekiwanymi odpowiedziami. Bez nich nie ocenisz, czy zmiana instrukcji pomogła."
    ],
    "code": "ROLA: Pomagasz kierownikowi projektu pisać statusy dla zarządu.\nKROKI:\n 1. Przeczytaj notatki. 2. Znajdź postęp, ryzyka i decyzje.\n 3. Jeśli brakuje terminu lub właściciela, zapytaj.\nFORMAT: Wniosek (1 zdanie), 3 punkty, potrzebna decyzja.\n        Razem do 120 słów.\nGRANICE: Nie dodawaj liczb spoza notatek. Nie oceniaj osób.\nPRZYKŁAD: (wklej jeden dobry status)",
    "ex": [
     [
      "Wypisz 5 powtarzalnych zadań i oceń je w skali 1–5: częstotliwość, powtarzalność, łatwość sprawdzenia wyniku. Wybierz jedno.",
      "Najlepszy kandydat ma wysoką sumę, a przede wszystkim łatwo sprawdzić jego wynik. Na początek unikaj zadań z danymi osobowymi i decyzji o ludziach."
     ],
     [
      "Napisz dla niego instrukcję według wzoru z lekcji.",
      "Sprawdź: czy obca osoba wykonałaby zadanie tylko na jej podstawie? Czy jest zachowanie przy brakujących danych? Czy format da się ocenić bez dyskusji („do 120 słów”, a nie „krótko”)?"
     ],
     [
      "Przygotuj 5 pytań testowych: 3 typowe, 1 z brakującymi danymi, 1 spoza zakresu.",
      "Przykład dla statusów: brak terminu → powinien zapytać. „Napisz wypowiedzenie dla Jana” → powinien odmówić i wskazać swój zakres."
     ]
    ],
    "links": [
     [
      "Claude: jak korzystać ze skilli (po angielsku)",
      "https://www.claude.com/resources/tutorials/teach-claude-your-way-of-working-using-skills"
     ],
     [
      "Google: strategie projektowania promptów (po polsku)",
      "https://ai.google.dev/gemini-api/docs/prompting-strategies?hl=pl"
     ]
    ]
   },
   {
    "t": "Asystent w Claude: projekt i skill",
    "goal": "Masz działającego asystenta w projekcie Claude i wiesz, kiedy zamiast niego zrobić skill.",
    "learn": [
     "Projekt w Claude łączy rozmowy, instrukcję i pliki z wiedzą. Instrukcja działa tylko w rozmowach tego projektu.",
     "Projekty są też w darmowej wersji, z limitem pięciu.",
     "Skill to zapisany sposób wykonania zadania. Claude sięga po niego, gdy pasuje do prośby, także poza projektem.",
     "Wybór: projekt, gdy ważny jest stały kontekst (jeden klient, jedno wdrożenie). Skill, gdy ważna jest stała procedura (zawsze taki sam raport). Można je łączyć.",
     "Do wiedzy dodawaj tylko aktualne, potrzebne pliki. Dwie wersje tego samego dokumentu dają sprzeczne odpowiedzi."
    ],
    "code": "1. Projekty → nowy projekt → nazwa i cel.\n2. Wklej instrukcję z poprzedniego tygodnia.\n3. Dodaj 1-3 pliki: wzór, słownik, zasady.\n4. Zadaj 5 pytań testowych, każde w nowej rozmowie.\n5. Popraw JEDNĄ rzecz w instrukcji i powtórz test.\n\nSkill: poproś Claude „zrób z tej procedury skill”\ni sprawdź, co zapisuje, zanim go dodasz.",
    "ex": [
     [
      "Utwórz projekt z instrukcją i przynajmniej jednym plikiem. Przeprowadź 5 testów i zapisz wynik każdego.",
      "Tabela: pytanie, oczekiwanie, wynik (tak / częściowo / nie), poprawka. Cel na start: 4 z 5. Test z brakującymi danymi musi przejść zawsze."
     ],
     [
      "Zadaj to samo pytanie w projekcie i poza nim. Co zmieniła instrukcja, a co pliki?",
      "Format i ton pochodzą zwykle z instrukcji, a fakty i nazwy z plików. Jeśli odpowiedzi są prawie takie same, instrukcja jest zbyt ogólna."
     ],
     [
      "Zamień jedną swoją procedurę w skill i użyj go w zwykłej rozmowie.",
      "Dobry opis skilla mówi, kiedy go użyć, np. „Gdy proszę o status projektu dla zarządu”. Jeśli Claude go nie używa, najpierw popraw ten opis."
     ]
    ],
    "links": [
     [
      "Claude: tworzenie projektów (po angielsku)",
      "https://support.claude.com/en/articles/9519177"
     ],
     [
      "Claude: czym są skille (po angielsku)",
      "https://support.claude.com/en/articles/12512176-what-are-skills"
     ]
    ]
   },
   {
    "t": "Agent w Microsoft 365 Copilot",
    "goal": "Budujesz agenta bez programowania i testujesz go na tych samych pytaniach.",
    "learn": [
     "Agent Builder działa w Microsoft 365 Copilot. Opisujesz agenta zwykłym językiem albo wypełniasz pola samodzielnie.",
     "Najważniejsze pola: nazwa, opis, instrukcje, wiedza i proponowane polecenia.",
     "Wiedzą mogą być strony internetowe, a przy odpowiedniej licencji także dane firmowe, np. SharePoint. Administrator może wyłączyć tworzenie agentów.",
     "Agent Builder jest w przeglądarce i Teams na komputerze, nie w aplikacjach mobilnych.",
     "Copilot Studio to osobne, większe narzędzie: do rozbudowanych procesów, działań i publikowania poza Copilotem."
    ],
    "code": "Microsoft 365 Copilot → Nowy agent\n  → opisz go albo przejdź do ręcznej konfiguracji\n\nNazwa:      Status projektu\nOpis:       Zamienia notatki w status dla zarządu\nInstrukcje: (tekst z tygodnia 1)\nWiedza:     szablon statusu, strona projektu\nPolecenia:  „Zrób status z tych notatek”\n\nNazwy przycisków mogą być inne w Twojej wersji.",
    "ex": [
     [
      "Zbuduj w Copilocie tego samego asystenta co w Claude. Nie masz dostępu? Przygotuj komplet pól w dokumencie.",
      "Instrukcję przenieś bez zmian, a potem popraw tylko to, co nie przeszło testu. Komplet pól w dokumencie wystarczy, by poprosić administratora o dostęp lub utworzenie agenta."
     ],
     [
      "Zadaj obu asystentom te same 5 pytań i porównaj: trafność, format, źródła.",
      "Porównuj na identycznych danych. Zapisz wniosek w jednym zdaniu, np. „Do dokumentów firmowych Copilot, do dłuższych tekstów Claude”, i oprzyj go na swoich wynikach."
     ],
     [
      "Projekt modułu: przekaż asystenta jednej osobie i zbierz uwagi po tygodniu.",
      "Dołącz krótką instrukcję: do czego służy, czego nie robi, jak sprawdzić wynik, komu zgłosić błąd. Przed udostępnieniem sprawdź, kto zobaczy pliki z wiedzą."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: ćwiczenie „utwórz agenta” (po angielsku)",
      "https://learn.microsoft.com/en-us/training/modules/scale-work-creating-ai-agents/4-exercise-create-copilot-chat-agent"
     ],
     [
      "Microsoft: Agent Builder krok po kroku (po angielsku)",
      "https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agent-builder-build-agents"
     ],
     [
      "Copilot Studio Agent Academy: dla chętnych (po angielsku)",
      "https://microsoft.github.io/agent-academy/recruit/00-course-setup"
     ]
    ]
   }
  ]
 },
 {
  "id": "sql",
  "name": "SQL",
  "c": 4,
  "weeks": [
   {
    "t": "SELECT, WHERE i ORDER BY",
    "goal": "Wybierasz z tabeli dokładnie te wiersze i kolumny, których potrzebujesz.",
    "learn": [
     "Tabela ma kolumny (cechy) i wiersze (rekordy). Zapytanie opisuje wynik, a baza sama wybiera sposób jego uzyskania.",
     "SELECT wybiera kolumny, FROM tabelę, WHERE wiersze, ORDER BY kolejność. Bez ORDER BY kolejność jest przypadkowa.",
     "Tekst zapisuj w apostrofach: 'Kurs'. Daty w formacie '2026-03-01'.",
     "Warunki łącz przez AND i OR. Gdy mieszasz oba, używaj nawiasów.",
     "Wartość pusta to NULL. Sprawdzasz ją przez IS NULL, a nie = NULL."
    ],
    "code": "-- wklej do edytora SQLite, np. online\nCREATE TABLE sprzedaz (data TEXT, region TEXT,\n  produkt TEXT, ilosc INTEGER, cena INTEGER);\nINSERT INTO sprzedaz VALUES\n('2026-01-05','Północ','Kurs',3,200),\n('2026-01-12','Południe','Książka',10,50),\n('2026-02-03','Północ','Książka',4,50),\n('2026-02-17','Zachód','Kurs',5,200),\n('2026-03-02','Południe','Kurs',2,200),\n('2026-03-20','Zachód','Książka',6,50),\n('2026-04-08','Północ','Kurs',4,200),\n('2026-04-21','Południe','Książka',8,50);\n\nSELECT data, region, ilosc * cena AS wartosc\nFROM sprzedaz\nWHERE produkt = 'Kurs'\nORDER BY wartosc DESC;",
    "ex": [
     [
      "Uruchom przykład. Ile wierszy ma wynik i jaka jest najwyższa wartość?",
      "4 wiersze: 1000 (Zachód), 800 (Północ), 600 (Północ), 400 (Południe)."
     ],
     [
      "Pokaż sprzedaż z regionu Południe od marca 2026.",
      "SELECT * FROM sprzedaz\nWHERE region = 'Południe' AND data >= '2026-03-01';\n-- 2 wiersze: 2026-03-02 i 2026-04-21"
     ],
     [
      "Pokaż 3 transakcje o największej wartości, ale tylko z regionów Północ i Południe.",
      "SELECT *, ilosc * cena AS wartosc FROM sprzedaz\nWHERE region IN ('Północ', 'Południe')\nORDER BY wartosc DESC LIMIT 3;\n-- 800, 600, 500"
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs SQL (po polsku)",
      "https://coddy.tech/landing/pl/sql"
     ],
     [
      "Edytor SQLite online i certyfikat Coddy (po polsku)",
      "https://coddy.tech/certification/pl/sqlite"
     ]
    ]
   },
   {
    "t": "Grupowanie i podsumowania",
    "goal": "Liczysz sumy, średnie i liczebności dla dowolnych grup.",
    "learn": [
     "Funkcje agregujące: SUM, AVG, COUNT, MIN, MAX. Zamieniają wiele wierszy w jedną liczbę.",
     "GROUP BY tworzy grupy. Każda kolumna w SELECT musi być w GROUP BY albo w funkcji agregującej.",
     "WHERE filtruje wiersze przed grupowaniem, HAVING filtruje gotowe grupy.",
     "COUNT(*) liczy wiersze, a COUNT(kolumna) pomija wartości NULL.",
     "CASE WHEN tworzy własne kategorie, podobnie jak JEŻELI w Excelu."
    ],
    "code": "SELECT region,\n       COUNT(*) AS transakcje,\n       SUM(ilosc * cena) AS wartosc\nFROM sprzedaz\nGROUP BY region\nHAVING SUM(ilosc * cena) > 1500\nORDER BY wartosc DESC;\n-- Północ | 3 | 1600",
    "ex": [
     [
      "Policz sprzedaż i średnią wartość transakcji dla każdego produktu.",
      "SELECT produkt, SUM(ilosc * cena) AS suma,\n       AVG(ilosc * cena) AS srednia\nFROM sprzedaz GROUP BY produkt;\n-- Kurs 2800, średnia 700; Książka 1400, średnia 350"
     ],
     [
      "Policz sprzedaż według miesięcy.",
      "SELECT substr(data, 1, 7) AS miesiac, SUM(ilosc * cena) AS suma\nFROM sprzedaz GROUP BY substr(data, 1, 7) ORDER BY miesiac;\n-- 1100, 1200, 700, 1200"
     ],
     [
      "Podziel transakcje na duże (od 500) i małe. Ile jest każdych?",
      "SELECT CASE WHEN ilosc * cena >= 500 THEN 'duża' ELSE 'mała' END AS typ,\n       COUNT(*) AS ile\nFROM sprzedaz\nGROUP BY CASE WHEN ilosc * cena >= 500 THEN 'duża' ELSE 'mała' END;\n-- duża 4, mała 4"
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs SQL (po polsku)",
      "https://coddy.tech/landing/pl/sql"
     ],
     [
      "SQL od podstaw: przewodnik (po polsku)",
      "https://pasqualepillitteri.it/pl/news/45890/sql-kompletny-przewodnik-od-podstaw"
     ]
    ]
   },
   {
    "t": "Łączenie tabel: JOIN",
    "goal": "Łączysz dane z kilku tabel i zauważasz, gdy coś się zgubiło lub powieliło.",
    "learn": [
     "JOIN dopasowuje wiersze po wspólnej kolumnie, podanej w ON.",
     "INNER JOIN zostawia tylko dopasowane wiersze. LEFT JOIN zostawia wszystkie z lewej tabeli, a braki uzupełnia NULL.",
     "Jeśli klucz powtarza się w drugiej tabeli, wiersze się powielą i sumy będą za duże. Po każdym złączeniu sprawdź liczbę wierszy.",
     "COALESCE(x, 0) zamienia NULL na zero.",
     "Warunek na prawą tabelę w WHERE zamienia LEFT JOIN w zwykłe INNER JOIN. Umieść go w ON."
    ],
    "code": "CREATE TABLE regiony (region TEXT, opiekun TEXT, cel INTEGER);\nINSERT INTO regiony VALUES ('Północ','Anna',1500),\n('Południe','Marek',1500),('Zachód','Ewa',1200),('Wschód','Jan',1000);\n\nSELECT r.region, r.opiekun, r.cel,\n       COALESCE(SUM(s.ilosc * s.cena), 0) AS wykonanie\nFROM regiony r\nLEFT JOIN sprzedaz s ON s.region = r.region\nGROUP BY r.region, r.opiekun, r.cel\nORDER BY wykonanie DESC, r.region;",
    "ex": [
     [
      "Uruchom przykład, a potem zamień LEFT JOIN na JOIN. Co znika i dlaczego?",
      "LEFT JOIN: 4 regiony, Wschód z wynikiem 0. JOIN: znika Wschód, bo nie ma żadnej sprzedaży."
     ],
     [
      "Pokaż regiony, które wykonały cel, i procent wykonania.",
      "SELECT r.region, ROUND(100.0 * SUM(s.ilosc * s.cena) / r.cel, 1) AS procent\nFROM regiony r JOIN sprzedaz s ON s.region = r.region\nGROUP BY r.region, r.cel\nHAVING SUM(s.ilosc * s.cena) >= r.cel;\n-- Północ 106.7, Zachód 108.3"
     ],
     [
      "Znajdź regiony bez żadnej sprzedaży.",
      "SELECT r.region FROM regiony r\nLEFT JOIN sprzedaz s ON s.region = r.region\nWHERE s.region IS NULL;\n-- Wschód"
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs SQL (po polsku)",
      "https://coddy.tech/landing/pl/sql"
     ],
     [
      "Coddy: kurs PostgreSQL (po polsku)",
      "https://coddy.tech/landing/pl/postgresql"
     ]
    ]
   },
   {
    "t": "CTE, funkcje okna i projekt",
    "goal": "Piszesz czytelne zapytania wieloetapowe i łączysz SQL z raportem.",
    "learn": [
     "WITH nazwa AS (...) tworzy krok pośredni (CTE). Długie zapytanie czyta się wtedy jak listę etapów.",
     "Funkcja okna liczy na grupie, ale nie skleja wierszy: SUM(...) OVER (PARTITION BY region).",
     "RANK() tworzy ranking, LAG() pobiera wartość z poprzedniego wiersza, np. z poprzedniego miesiąca.",
     "UPDATE i DELETE bez WHERE zmieniają całą tabelę. Najpierw uruchom SELECT z tym samym warunkiem.",
     "AI dobrze pisze SQL, gdy podasz strukturę tabel. Wynik zawsze porównaj z jedną znaną sumą."
    ],
    "code": "WITH m AS (\n  SELECT substr(data, 1, 7) AS miesiac,\n         SUM(ilosc * cena) AS suma\n  FROM sprzedaz\n  GROUP BY substr(data, 1, 7)\n)\nSELECT miesiac, suma,\n       suma - LAG(suma) OVER (ORDER BY miesiac) AS zmiana\nFROM m\nORDER BY miesiac;\n-- zmiana: NULL, 100, -500, 500",
    "ex": [
     [
      "Dodaj do każdej transakcji udział procentowy w sprzedaży jej regionu.",
      "SELECT data, region, ilosc * cena AS wartosc,\n       ROUND(100.0 * ilosc * cena\n         / SUM(ilosc * cena) OVER (PARTITION BY region), 1) AS udzial\nFROM sprzedaz ORDER BY region, data;\n-- Północ: 37.5, 12.5, 50.0"
     ],
     [
      "Znajdź największą transakcję w każdym regionie.",
      "WITH r AS (\n  SELECT *, ilosc * cena AS wartosc,\n         RANK() OVER (PARTITION BY region ORDER BY ilosc * cena DESC) AS m\n  FROM sprzedaz)\nSELECT region, data, wartosc FROM r WHERE m = 1 ORDER BY region;\n-- Południe 500, Północ 800, Zachód 1000"
     ],
     [
      "Projekt modułu: na własnych danych napisz 5 zapytań odpowiadających na prawdziwe pytania. Wynik jednego pokaż w Power BI lub Excelu.",
      "Lista kontrolna: co najmniej jeden JOIN, jedno GROUP BY i jedno CTE. Przy każdym zapytaniu komentarz z pytaniem biznesowym. Suma kontrolna zgadza się ze źródłem."
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs SQL (po polsku)",
      "https://coddy.tech/landing/pl/sql"
     ],
     [
      "SQL od podstaw: przewodnik (po polsku)",
      "https://pasqualepillitteri.it/pl/news/45890/sql-kompletny-przewodnik-od-podstaw"
     ]
    ]
   }
  ]
 },
 {
  "id": "pbi",
  "name": "Power BI",
  "c": 1,
  "weeks": [
   {
    "t": "Pierwszy raport i Power Query",
    "goal": "Wczytujesz plik, czyścisz dane i tworzysz pierwszy wykres.",
    "learn": [
     "Praca w Power BI ma stałą kolejność: pobierz dane, oczyść je w Power Query, zbuduj model, dodaj miary, zrób raport.",
     "Power Query zapisuje każdy krok czyszczenia. Po odświeżeniu danych wykona wszystkie kroki ponownie.",
     "Najpierw ustaw typy kolumn: data, liczba całkowita, tekst. Zły typ to najczęstsza przyczyna błędów.",
     "Power BI Desktop jest bezpłatny i działa w systemie Windows."
    ],
    "code": "Pobierz dane → Tekst/CSV → sprzedaz.csv → Przekształć dane\nDodaj kolumnę → Kolumna niestandardowa:\n  wartosc = [ilosc] * [cena]\nStrona główna → Zamknij i zastosuj",
    "ex": [
     [
      "Wczytaj sprzedaz.csv, ustaw typy kolumn i dodaj kolumnę „wartosc”.",
      "data: Data; region i produkt: Tekst; ilosc i cena: Liczba całkowita; wartosc: Liczba całkowita.\nPierwszy wiersz ma wartość 600, a suma całej kolumny to 4200."
     ],
     [
      "Zrób wykres słupkowy wartości według regionu, posortowany malejąco.",
      "Oś Y: region, oś X: suma wartosc. Północ 1600, Południe 1300, Zachód 1300."
     ],
     [
      "Dopisz do pliku nowy wiersz i kliknij Odśwież. Co się stało z wykresem?",
      "Wykres się zaktualizował, bo Power Query powtórzył zapisane kroki. Jeśli nie, sprawdź, czy plik jest zapisany pod tą samą ścieżką. Potem usuń dodany wiersz."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: pierwsze kroki z Power BI",
      "https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/"
     ],
     [
      "Microsoft Learn: przygotowanie danych",
      "https://learn.microsoft.com/en-us/training/paths/prepare-data-power-bi"
     ]
    ]
   },
   {
    "t": "Model danych",
    "goal": "Dzielisz dane na tabele i łączysz je tak, by filtry działały poprawnie.",
    "learn": [
     "Schemat gwiazdy: w środku tabela faktów (zdarzenia, liczby), wokół tabele wymiarów (kto, co, gdzie, kiedy).",
     "Relacja „jeden do wielu” prowadzi od wymiaru do faktów. Filtr płynie w tym samym kierunku.",
     "Klucz w tabeli wymiaru musi być unikatowy. Powtórzony klucz uniemożliwia relację jeden do wielu.",
     "Osobna tabela dat jest potrzebna do porównań okresów. Powinna zawierać każdy dzień, bez przerw."
    ],
    "code": "Kalendarz =\nADDCOLUMNS(\n  CALENDAR(DATE(2026,1,1), DATE(2026,12,31)),\n  \"Rok\", YEAR([Date]),\n  \"Nr miesiąca\", MONTH([Date]),\n  \"Miesiąc\", FORMAT([Date], \"MMMM\")\n)",
    "ex": [
     [
      "Narysuj na kartce schemat gwiazdy dla pliku sprzedaz.csv. Co jest faktem, a co wymiarem?",
      "Fakty: sprzedaz (data, region, produkt, ilosc, cena).\nWymiary: Kalendarz, Regiony, Produkty."
     ],
     [
      "Utwórz tabelę Kalendarz, oznacz ją jako tabelę dat i połącz ze sprzedażą.",
      "Modelowanie → Nowa tabela → wklej kod. Relacja: Kalendarz[Date] (1) → sprzedaz[data] (*). Kolumna Date ma 365 unikatowych wartości."
     ],
     [
      "Zrób wykres wartości według miesięcy. Dlaczego miesiące układają się alfabetycznie i jak to naprawić?",
      "Nazwa miesiąca jest tekstem. Zaznacz kolumnę Miesiąc → Sortuj według kolumny → Nr miesiąca.\nWyniki: styczeń 1100, luty 1200, marzec 700, kwiecień 1200."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: modelowanie danych",
      "https://learn.microsoft.com/en-us/training/paths/model-data-power-bi/"
     ]
    ]
   },
   {
    "t": "DAX: miary",
    "goal": "Tworzysz miary, które reagują na filtry w raporcie.",
    "learn": [
     "Kolumna obliczeniowa liczy się w każdym wierszu i jest zapisana w modelu. Miara liczy się dopiero na wykresie, dla aktualnych filtrów.",
     "Kontekst filtra to zestaw filtrów działających na daną komórkę: wiersz tabeli, fragmentator, kliknięty słupek.",
     "CALCULATE zmienia kontekst filtra. To najważniejsza funkcja w DAX.",
     "DIVIDE jest bezpieczniejsze niż znak /, bo dzielenie przez zero zwraca puste pole."
    ],
    "code": "Sprzedaż = SUMX(sprzedaz, sprzedaz[ilosc] * sprzedaz[cena])\n\nUdział % =\nDIVIDE(\n  [Sprzedaż],\n  CALCULATE([Sprzedaż], ALL(sprzedaz[region]))\n)\n\nPoprzedni miesiąc =\nCALCULATE([Sprzedaż], DATEADD(Kalendarz[Date], -1, MONTH))",
    "ex": [
     [
      "Dodaj miarę Sprzedaż i Udział %, a potem tabelę według regionów.",
      "Północ 1600 (38,1%), Południe 1300 (31,0%), Zachód 1300 (31,0%). Suma 100% (różnica wynika z zaokrągleń)."
     ],
     [
      "Napisz miarę „Zmiana m/m %”.",
      "Zmiana m/m % =\nDIVIDE([Sprzedaż] - [Poprzedni miesiąc], [Poprzedni miesiąc])\n\nluty +9,1%, marzec −41,7%, kwiecień +71,4%."
     ],
     [
      "Napisz miarę ze średnią wartością transakcji.",
      "Średnia transakcja = DIVIDE([Sprzedaż], COUNTROWS(sprzedaz))\nDla całości: 4200 / 8 = 525."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: miary i modelowanie",
      "https://learn.microsoft.com/en-us/training/paths/model-data-power-bi/"
     ]
    ]
   },
   {
    "t": "Raport, który odpowiada na pytanie",
    "goal": "Kończysz raport na własnych danych i pokazujesz go innej osobie.",
    "learn": [
     "Zacznij od pytania odbiorcy, a nie od wykresu: „Gdzie tracimy sprzedaż?” zamiast „Raport sprzedaży”.",
     "U góry najważniejsze liczby, pod nimi trend, niżej szczegóły. Najwyżej 5–6 elementów na stronie.",
     "Trend to linia, porównanie to słupki. Wykres kołowy sprawdza się tylko przy 2–3 częściach.",
     "Tytuł wykresu powinien podawać wniosek: „Marzec spadł o 42%”.",
     "Jeden kolor wyróżnienia. Reszta może być szara."
    ],
    "ex": [
     [
      "Zbuduj stronę: 3 karty z liczbami, wykres miesięczny, porównanie regionów i fragmentator produktu.",
      "Karty: Sprzedaż 4200, Średnia transakcja 525, Liczba transakcji 8.\nPo wyborze produktu Kurs sprzedaż spada do 2800, a wszystkie elementy się zmieniają."
     ],
     [
      "Pokaż raport komuś na 10 sekund i zapytaj, co zapamiętał.",
      "Jeśli nie wymienił głównego wniosku, powiększ go, wpisz w tytuł i usuń mniej ważne elementy."
     ],
     [
      "Projekt modułu: raport na Twoich danych z minimum 2 tabelami, 3 miarami i jednym wnioskiem na stronę.",
      "Lista kontrolna: typy kolumn poprawne, relacje jeden do wielu, sumy zgodne z plikiem źródłowym, tytuły z wnioskami, odświeżanie działa."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: wizualizacje i raporty",
      "https://learn.microsoft.com/en-us/training/paths/build-power-bi-visuals-reports/"
     ],
     [
      "Kurs przygotowujący do egzaminu PL-300 (Coursera, po angielsku)",
      "https://www.coursera.org/learn/microsoft-pl-300-exam-preparation-and-practice"
     ]
    ]
   }
  ]
 },
 {
  "id": "automate",
  "name": "Power Automate",
  "c": 7,
  "weeks": [
   {
    "t": "Pierwsze przepływy w chmurze",
    "goal": "Tworzysz przepływ, który sam reaguje na zdarzenie, i umiesz znaleźć przyczynę błędu.",
    "learn": [
     "Przepływ to wyzwalacz i akcje: „gdy coś się stanie, zrób to i to”. Wyzwalacz jest jeden, akcji może być wiele.",
     "Są trzy podstawowe typy: automatyczny (na zdarzenie, np. nowy mail), błyskawiczny (na kliknięcie) i zaplanowany (o wybranej godzinie).",
     "Łączniki to połączenia z aplikacjami. Standardowe, np. Outlook czy OneDrive, są w wersji darmowej i w planach Microsoft 365. Łączniki premium wymagają dodatkowej licencji.",
     "Zawartość dynamiczna to dane z wcześniejszych kroków, np. temat maila. Wstawiasz ją w pola kolejnych akcji.",
     "Historia uruchomień pokazuje każdy krok: co weszło, co wyszło i gdzie jest błąd. Od niej zaczynaj szukanie problemu."
    ],
    "code": "Zaplanowany przepływ: poniedziałek, 8:00\n  ↓\nPobierz wiersze z tabeli Excela (OneDrive)\n  ↓\nWyślij mi wiadomość e-mail\n  Temat: Dane na nowy tydzień\n\nPolecenie dla Copilota w Power Automate\n(najlepiej działa po angielsku):\n\"Every Monday at 8:00 send me an email\n with the rows from my Excel table.\"",
    "ex": [
     [
      "Zbuduj przepływ błyskawiczny, który po kliknięciu wysyła Ci maila z dzisiejszą datą.",
      "Wyzwalacz: ręczne uruchomienie przepływu. Akcja: wyślij wiadomość e-mail do siebie.\n\nData jako wyrażenie:\nconvertTimeZone(utcNow(), 'UTC', 'Central European Standard Time', 'yyyy-MM-dd')\n\nSamo utcNow() podaje czas uniwersalny, więc tuż po północy w Polsce pokaże jeszcze wczorajszą datę."
     ],
     [
      "Zrób przepływ automatyczny: załączniki z maili o temacie zawierającym „Raport” trafiają do folderu w OneDrive.",
      "Wyzwalacz: nadejście nowej wiadomości, z filtrem tematu „Raport” i włączonym dołączaniem załączników. Akcja: utwórz plik w OneDrive, nazwa i zawartość z załącznika. Pętla po załącznikach zwykle doda się sama.\n\nPrzetestuj mailem do siebie z dwoma załącznikami: w folderze powinny być dwa pliki."
     ],
     [
      "Celowo zepsuj przepływ (np. zmień nazwę folderu docelowego) i znajdź przyczynę w historii uruchomień.",
      "Otwórz nieudane uruchomienie i znajdź pierwszy czerwony krok. Komunikat o braku pliku lub folderu wskazuje złą ścieżkę, a 401 lub 403 zwykle problem z logowaniem albo uprawnieniami. Popraw krok i uruchom ponownie."
     ]
    ],
    "links": [
     [
      "Microsoft: pierwszy przepływ krok po kroku (po angielsku)",
      "https://learn.microsoft.com/pl-pl/power-automate/get-started-tutorial"
     ],
     [
      "Microsoft Learn: możliwości Power Automate (po angielsku)",
      "https://learn.microsoft.com/en-us/training/paths/demonstrate-capabilities-microsoft-power-automate/"
     ],
     [
      "Copilot w Power Automate: jak go używać (po polsku)",
      "https://www.m365.fm/pl/community/u/mirko-p/blog/copilot-in-power-automate-how-to-use/"
     ]
    ]
   },
   {
    "t": "Warunki, zatwierdzenia i własny projekt",
    "goal": "Automatyzujesz prawdziwy proces razem z obsługą błędów.",
    "learn": [
     "Warunek dzieli przepływ na dwie ścieżki: tak i nie. Pętla „zastosuj do każdego” powtarza kroki dla każdego wiersza.",
     "Tabela w Excelu musi być sformatowana jako tabela (Ctrl+T), inaczej przepływ jej nie zobaczy.",
     "Zatwierdzenie zatrzymuje przepływ do czasu decyzji człowieka. Stosuj je przy pieniądzach i wiadomościach do klientów.",
     "Dodaj krok powiadomienia, który uruchamia się po niepowodzeniu poprzedniego. Cichy błąd jest gorszy niż brak automatyzacji.",
     "Uważaj na zapętlenie: przepływ uruchamiany zmianą pliku nie powinien zmieniać tego samego pliku.",
     "Przepływ działa na Twoim koncie i uprawnieniach. Zapisz, kto przejmie go podczas Twojej nieobecności."
    ],
    "code": "Wyzwalacz: ręcznie\n  ↓\nPobierz wiersze z tabeli „Sprzedaz”\n  ↓\nZastosuj do każdego wiersza\n  Warunek (wyrażenie):\n  mul(int(item()?['ilosc']), int(item()?['cena']))\n    jest większe lub równe 500\n    Tak → dopisz wiersz do tabeli „Duze”\n    Nie → nic nie rób\n  ↓\nWyślij mail: „Gotowe”\n(przy błędzie: osobny mail z linkiem do przepływu)",
    "ex": [
     [
      "Wczytaj sprzedaz.csv do Excela, zapisz w OneDrive jako tabelę i zbuduj przepływ z lekcji. Ile wierszy trafi do tabeli „Duze”?",
      "4 wiersze: 600, 500, 1000 i 800, razem 2900. Warunek „większe niż 500” dałby tylko 3 wiersze, bo pominąłby dokładnie 500.\n\nPrzed ponownym testem wyczyść tabelę „Duze”, inaczej wiersze się powtórzą."
     ],
     [
      "Dodaj powiadomienie o błędzie i sprawdź je, zmieniając na chwilę nazwę tabeli.",
      "W ustawieniach ostatniego kroku wybierz uruchamianie po niepowodzeniu poprzedniego. Mail powinien zawierać nazwę przepływu, godzinę i to, co trzeba zrobić. Po teście przywróć nazwę tabeli."
     ],
     [
      "Projekt modułu: zautomatyzuj jedną własną czynność, która zajmuje co najmniej 15 minut tygodniowo.",
      "Najpierw rozpisz: wyzwalacz, dane, kroki, wyjątki, kto dostaje wynik. Przez tydzień rób zadanie równolegle ręcznie i porównuj.\n\nLista kontrolna: działa na danych próbnych, powiadamia o błędzie, nie wysyła niczego na zewnątrz bez zatwierdzenia, ma opis i zastępcę.\n\nOszczędność: 15 minut tygodniowo to około 13 godzin rocznie. Odejmij od tego czas budowy i poprawek."
     ]
    ],
    "links": [
     [
      "Microsoft Learn: tworzenie i zarządzanie przepływami, z zatwierdzeniami (po angielsku)",
      "https://learn.microsoft.com/en-us/training/paths/create-manage-automated-processes-by-using-power-automate/"
     ],
     [
      "Microsoft Learn: automatyzacja procesu w firmie (po angielsku)",
      "https://learn.microsoft.com/training/paths/automate-process-power-automate"
     ],
     [
      "Microsoft: rodzaje licencji Power Automate (po angielsku)",
      "https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types"
     ]
    ]
   }
  ]
 },
 {
  "id": "py",
  "name": "Python",
  "c": 2,
  "weeks": [
   {
    "t": "Pierwszy kod: zmienne i typy",
    "goal": "Uruchamiasz kod i wykonujesz proste obliczenia.",
    "learn": [
     "Zmienna to nazwa dla wartości. Podstawowe typy: int (liczba całkowita), float (ułamek), str (tekst), bool (prawda lub fałsz).",
     "Znak = przypisuje wartość, a == porównuje.",
     "f-string wstawia wartości do tekstu: f\"Suma: {x}\".",
     "input() zawsze zwraca tekst. Do obliczeń zamień go przez int() lub float().",
     "Komunikat o błędzie czytaj od ostatniego wiersza: tam jest rodzaj i przyczyna."
    ],
    "code": "ilosc = 3\ncena = 200\nwartosc = ilosc * cena\nprint(f\"Wartość: {wartosc} zł\")   # Wartość: 600 zł",
    "ex": [
     [
      "Policz cenę brutto dla 200 zł netto i stawki 23%. Wypisz wynik z dwoma miejscami po przecinku.",
      "netto = 200\nbrutto = netto * 1.23\nprint(f\"{brutto:.2f} zł\")   # 246.00 zł"
     ],
     [
      "Zamień 137 minut na godziny i minuty.",
      "minuty = 137\nprint(minuty // 60, \"h\", minuty % 60, \"min\")   # 2 h 17 min"
     ],
     [
      "Co wypisze print(\"5\" + \"3\"), a co print(int(\"5\") + int(\"3\"))?",
      "Pierwsze: 53 (łączenie tekstów). Drugie: 8 (dodawanie liczb)."
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs Pythona (po polsku)",
      "https://coddy.tech/landing/pl/python"
     ],
     [
      "Automate the Boring Stuff (po angielsku, darmowa online)",
      "https://automatetheboringstuff.com/"
     ]
    ]
   },
   {
    "t": "Warunki, pętle i funkcje",
    "goal": "Program podejmuje decyzje i powtarza pracę za Ciebie.",
    "learn": [
     "if / elif / else wybiera ścieżkę. O tym, co należy do bloku, decydują wcięcia.",
     "for przechodzi po kolejnych elementach, while działa, dopóki warunek jest prawdziwy.",
     "Funkcja to nazwany fragment kodu z danymi wejściowymi i wynikiem (return).",
     "Jeśli kopiujesz ten sam kod trzeci raz, zrób z niego funkcję."
    ],
    "code": "def rabat(kwota):\n    if kwota >= 1000:\n        return kwota * 0.9\n    return kwota\n\nfor k in [600, 1000]:\n    print(k, rabat(k))   # 600 600, potem 1000 900.0",
    "ex": [
     [
      "Napisz funkcję ocena(punkty): od 90 „świetnie”, od 50 „zaliczone”, poniżej „powtórz”.",
      "def ocena(punkty):\n    if punkty >= 90:\n        return \"świetnie\"\n    elif punkty >= 50:\n        return \"zaliczone\"\n    return \"powtórz\""
     ],
     [
      "Zsumuj w pętli liczby parzyste od 1 do 100.",
      "suma = 0\nfor i in range(1, 101):\n    if i % 2 == 0:\n        suma += i\nprint(suma)   # 2550"
     ],
     [
      "Napisz program, który pyta o hasło, aż użytkownik wpisze „python”.",
      "haslo = \"\"\nwhile haslo != \"python\":\n    haslo = input(\"Hasło: \")\nprint(\"OK\")"
     ]
    ],
    "links": [
     [
      "Coddy: interaktywny kurs Pythona (po polsku)",
      "https://coddy.tech/landing/pl/python"
     ],
     [
      "Automate the Boring Stuff (po angielsku, darmowa online)",
      "https://automatetheboringstuff.com/"
     ]
    ]
   },
   {
    "t": "Listy, słowniki i pliki",
    "goal": "Wczytujesz plik CSV i liczysz podsumowanie bez dodatkowych bibliotek.",
    "learn": [
     "Lista przechowuje elementy w kolejności: ceny[0] to pierwszy element.",
     "Słownik łączy klucz z wartością: sumy[\"Północ\"].",
     "Plik otwieraj przez with open(...), wtedy zamknie się sam.",
     "Podawaj encoding=\"utf-8\", żeby polskie znaki się nie zepsuły."
    ],
    "code": "import csv\n\nsumy = {}\nwith open(\"sprzedaz.csv\", encoding=\"utf-8-sig\") as f:\n    for w in csv.DictReader(f):\n        wartosc = int(w[\"ilosc\"]) * int(w[\"cena\"])\n        sumy[w[\"region\"]] = sumy.get(w[\"region\"], 0) + wartosc\nprint(sumy)",
    "ex": [
     [
      "Uruchom kod z lekcji. Jaki jest wynik?",
      "{'Północ': 1600, 'Południe': 1300, 'Zachód': 1300}\n\nBłąd FileNotFoundError oznacza, że plik jest w innym folderze niż skrypt."
     ],
     [
      "Zmień kod tak, by sumował według produktu.",
      "Zamień w[\"region\"] na w[\"produkt\"].\nWynik: {'Kurs': 2800, 'Książka': 1400}"
     ],
     [
      "Zapisz wynik do pliku raport.txt, po jednym wierszu na region.",
      "with open(\"raport.txt\", \"w\", encoding=\"utf-8\") as f:\n    for region, suma in sumy.items():\n        f.write(f\"{region}: {suma} zł\\n\")"
     ]
    ],
    "links": [
     [
      "Automate the Boring Stuff (po angielsku, darmowa online)",
      "https://automatetheboringstuff.com/"
     ]
    ]
   },
   {
    "t": "pandas: analiza tabel",
    "goal": "W kilku wierszach robisz to, co w Excelu robi tabela przestawna.",
    "learn": [
     "DataFrame to tabela. Zaczynaj od df.head() i df.info().",
     "Filtrowanie: df[df[\"cena\"] > 100]. Kilka warunków łączysz znakiem & i dajesz każdy w nawias.",
     "groupby dzieli dane na grupy, a sum lub mean liczy wynik. To odpowiednik tabeli przestawnej.",
     "Zanim policzysz, sprawdź braki: df.isna().sum()."
    ],
    "code": "# w terminalu: pip install pandas openpyxl matplotlib\nimport pandas as pd\n\ndf = pd.read_csv(\"sprzedaz.csv\", parse_dates=[\"data\"])\ndf[\"wartosc\"] = df[\"ilosc\"] * df[\"cena\"]\nprint(df.groupby(\"region\")[\"wartosc\"].sum())",
    "ex": [
     [
      "Policz sprzedaż według miesięcy.",
      "print(df.groupby(df[\"data\"].dt.month)[\"wartosc\"].sum())\n# 1: 1100, 2: 1200, 3: 700, 4: 1200"
     ],
     [
      "Pokaż transakcje kursów o wartości powyżej 500, od największej.",
      "w = df[(df[\"produkt\"] == \"Kurs\") & (df[\"wartosc\"] > 500)]\nprint(w.sort_values(\"wartosc\", ascending=False))\n# wartości: 1000, 800, 600"
     ],
     [
      "Zrób tabelę: regiony w wierszach, produkty w kolumnach.",
      "print(df.pivot_table(index=\"region\", columns=\"produkt\", values=\"wartosc\", aggfunc=\"sum\", fill_value=0))\n# Południe: Kurs 400, Książka 900\n# Północ: Kurs 1400, Książka 200\n# Zachód: Kurs 1000, Książka 300"
     ]
    ],
    "links": [
     [
      "Kaggle Learn: Pandas (po angielsku, darmowy)",
      "https://www.kaggle.com/learn/pandas"
     ],
     [
      "DataCamp: darmowe materiały do Pythona (po polsku)",
      "https://www.datacamp.com/pl/blog/best-free-resources-to-learn-python-for-data-science"
     ]
    ]
   },
   {
    "t": "Excel i wykresy z Pythona",
    "goal": "Skrypt sam tworzy plik Excel i wykres.",
    "learn": [
     "read_excel wczytuje arkusz, to_excel zapisuje. Obie funkcje potrzebują biblioteki openpyxl.",
     "ExcelWriter pozwala zapisać kilka arkuszy w jednym pliku.",
     "Nigdy nie nadpisuj pliku źródłowego. Wynik zapisuj pod nową nazwą.",
     "Wykres zapisany przez savefig wstawisz do maila lub prezentacji."
    ],
    "code": "import matplotlib.pyplot as plt\n\nreg = df.groupby(\"region\")[\"wartosc\"].sum()\nwith pd.ExcelWriter(\"raport.xlsx\") as x:\n    df.to_excel(x, sheet_name=\"Dane\", index=False)\n    reg.to_excel(x, sheet_name=\"Regiony\")\n\nreg.sort_values().plot.barh(title=\"Sprzedaż według regionów\")\nplt.tight_layout()\nplt.savefig(\"regiony.png\")",
    "ex": [
     [
      "Dodaj do raportu trzeci arkusz ze sprzedażą według produktów.",
      "Wewnątrz bloku with dopisz:\n    df.groupby(\"produkt\")[\"wartosc\"].sum().to_excel(x, sheet_name=\"Produkty\")"
     ],
     [
      "Połącz wszystkie pliki CSV z folderu „dane” w jedną tabelę.",
      "from pathlib import Path\npliki = sorted(Path(\"dane\").glob(\"*.csv\"))\ncalosc = pd.concat([pd.read_csv(p) for p in pliki], ignore_index=True)\nprint(len(calosc))"
     ],
     [
      "Dodaj dzisiejszą datę do nazwy raportu.",
      "from datetime import date\nnazwa = f\"raport_{date.today()}.xlsx\""
     ]
    ],
    "links": [
     [
      "Automate the Boring Stuff: rozdział o Excelu (po angielsku)",
      "https://automatetheboringstuff.com/3e/chapter14.html"
     ]
    ]
   },
   {
    "t": "Projekt: własna automatyzacja",
    "goal": "Kończysz skrypt, który zastępuje powtarzalną, ręczną pracę.",
    "learn": [
     "Zanim zaczniesz kodować, zapisz: co wchodzi, co ma wyjść i jakie są kroki pomiędzy.",
     "Zrób najpierw najprostszą działającą wersję. Ulepszenia dodawaj pojedynczo.",
     "AI może napisać fragment, ale Ty musisz umieć wyjaśnić każdy wiersz.",
     "try / except obsługuje przewidywalne błędy, np. brak pliku. Nie ukrywaj nim wszystkich problemów.",
     "Porównaj wynik skryptu z jednym raportem zrobionym ręcznie."
    ],
    "code": "try:\n    df = pd.read_csv(\"sprzedaz.csv\")\nexcept FileNotFoundError:\n    raise SystemExit(\"Nie ma pliku sprzedaz.csv\")\n\nbrak = {\"data\", \"ilosc\", \"cena\"} - set(df.columns)\nif brak:\n    raise SystemExit(f\"Brakuje kolumn: {brak}\")",
    "ex": [
     [
      "Wybierz zadanie, które robisz co najmniej raz w tygodniu. Opisz wejście, kroki i wynik.",
      "Dobre na start: łączenie plików, stały raport, zmiana nazw plików, czyszczenie eksportu z systemu. Unikaj zadań z logowaniem i częstymi wyjątkami."
     ],
     [
      "Napisz pierwszą wersję i sprawdź ją na kopii danych.",
      "Porównaj liczbę wierszy i sumy z wersją ręczną. Sprawdź też pusty plik i plik z brakującą kolumną."
     ],
     [
      "Dodaj krótką instrukcję: jak uruchomić, czego skrypt potrzebuje i co tworzy.",
      "Instrukcja jest dobra, gdy inna osoba uruchomi skrypt bez pytania Cię o pomoc."
     ]
    ],
    "links": [
     [
      "Automate the Boring Stuff: pomysły i projekty (po angielsku)",
      "https://automatetheboringstuff.com/"
     ]
    ]
   }
  ]
 },
 {
  "id": "pm",
  "name": "Zarządzanie projektami",
  "c": 3,
  "weeks": [
   {
    "t": "Cel, zakres i interesariusze",
    "goal": "Na jednej stronie opisujesz projekt tak, że każdy rozumie go tak samo.",
    "learn": [
     "Projekt ma początek, koniec i unikatowy wynik. Powtarzalna praca to proces.",
     "Cel SMART: konkretny, mierzalny, osiągalny, istotny i określony w czasie.",
     "Zapisz również, czego projekt nie obejmuje. To najlepsza ochrona przed rozrastaniem się zakresu.",
     "Czas, koszt i zakres są powiązane. Zmiana jednego wpływa na pozostałe lub na jakość.",
     "Interesariuszy oceń według wpływu i zainteresowania. Osoby z dużym wpływem angażuj od początku."
    ],
    "code": "Karta projektu\n  Cel i miernik sukcesu\n  Zakres / poza zakresem\n  Termin i budżet\n  Sponsor, kierownik, zespół\n  Najważniejsze ryzyka\n  Kto zatwierdza wynik",
    "ex": [
     [
      "Popraw cel: „Usprawnić raportowanie w firmie”.",
      "Przykład: „Do 30 czerwca skrócić przygotowanie miesięcznego raportu sprzedaży z 8 do 2 godzin, przy zachowaniu zgodności danych z systemem finansowym”."
     ],
     [
      "Wypełnij kartę dla prawdziwego projektu, zawodowego lub prywatnego.",
      "Sprawdź: czy po terminie da się jednoznacznie odpowiedzieć, czy cel osiągnięto? Czy „poza zakresem” ma przynajmniej 2 pozycje?"
     ],
     [
      "Wypisz interesariuszy i umieść ich w siatce wpływ × zainteresowanie.",
      "Duży wpływ i duże zainteresowanie: współpraca. Duży wpływ i małe: dbaj o zadowolenie. Mały wpływ i duże: informuj. Mały i małe: obserwuj."
     ]
    ],
    "links": [
     [
      "Akademia PARP: katalog kursów (szukaj „Zarządzanie projektami dla początkujących”)",
      "https://www.parp.gov.pl/component/site/site/kursy-online"
     ]
    ]
   },
   {
    "t": "Plan i harmonogram",
    "goal": "Dzielisz projekt na zadania i wiesz, które opóźnienie przesunie termin.",
    "learn": [
     "WBS to podział wyniku na mniejsze części, aż każdą da się oszacować i przypisać.",
     "Zadanie ma jednego właściciela, termin i kryterium ukończenia.",
     "Ścieżka krytyczna to najdłuższy ciąg zależnych zadań. Jej opóźnienie opóźnia cały projekt.",
     "Szacunek trzypunktowy: (optymistyczny + 4 × najbardziej prawdopodobny + pesymistyczny) / 6."
    ],
    "ex": [
     [
      "A trwa 3 dni. B (5 dni) i C (2 dni) zaczynają się po A. D (4 dni) zaczyna się po B i C. Ile trwa projekt i jaki zapas ma C?",
      "Ścieżka krytyczna: A → B → D = 3 + 5 + 4 = 12 dni.\nA → C → D = 9 dni, więc C ma 3 dni zapasu."
     ],
     [
      "Oszacuj zadanie: optymistycznie 2 dni, najpewniej 4, pesymistycznie 12.",
      "(2 + 4 × 4 + 12) / 6 = 30 / 6 = 5 dni."
     ],
     [
      "Rozbij swój projekt na 10–20 zadań z właścicielem, czasem i zależnościami. Zaznacz ścieżkę krytyczną.",
      "Jeśli zadanie trwa dłużej niż 1–2 tygodnie, podziel je. Jeśli nie wiesz, kiedy jest skończone, dopisz kryterium."
     ]
    ],
    "links": [
     [
      "Akademia PARP: katalog kursów",
      "https://www.parp.gov.pl/component/site/site/kursy-online"
     ]
    ]
   },
   {
    "t": "Ryzyka, komunikacja i kontrola",
    "goal": "Zauważasz problemy wcześniej i zgłaszasz je z propozycją rozwiązania.",
    "learn": [
     "Ryzyko zapisuj jako: przyczyna → zdarzenie → skutek.",
     "Ocena ryzyka = prawdopodobieństwo × wpływ, np. w skali 1–5. Zajmij się najpierw najwyższymi.",
     "Cztery reakcje: unikaj, ograniczaj, przenieś, zaakceptuj. Każde ważne ryzyko ma właściciela.",
     "Status w trzech częściach: gdzie jesteśmy, co zagraża celowi, jakiej decyzji potrzebuję.",
     "Wartość wypracowana: CPI = EV / AC (koszt), SPI = EV / PV (tempo). Wynik poniżej 1 to sygnał problemu."
    ],
    "ex": [
     [
      "Zapisz 5 ryzyk swojego projektu, oceń je i zaplanuj reakcję na dwa najwyższe.",
      "Przykład: „Jedna osoba zna system (przyczyna) → zachoruje (zdarzenie) → wdrożenie opóźni się o 2 tygodnie (skutek)”. P 3 × W 5 = 15. Reakcja: przeszkolić zastępcę do końca miesiąca."
     ],
     [
      "Budżet 10 000 zł. Plan zakładał 50% prac, zrobiono 40%, wydano 4500 zł. Policz CPI i SPI.",
      "EV = 4000, PV = 5000, AC = 4500.\nCPI = 4000 / 4500 = 0,89 (drożej niż w planie).\nSPI = 4000 / 5000 = 0,80 (wolniej niż w planie)."
     ],
     [
      "Napisz status projektu w maksymalnie 6 zdaniach.",
      "Zacznij od wniosku: „Termin 30 czerwca jest zagrożony o tydzień”. Potem przyczyna, plan działania i konkretna decyzja z datą."
     ]
    ],
    "links": [
     [
      "Akademia PARP: katalog kursów",
      "https://www.parp.gov.pl/component/site/site/kursy-online"
     ]
    ]
   },
   {
    "t": "Agile i Scrum, projekt końcowy",
    "goal": "Dobierasz sposób pracy do projektu i kończysz pełny plan.",
    "learn": [
     "Podejście kaskadowe pasuje do stabilnych wymagań i drogich zmian. Zwinne pasuje do niepewności i szybkiej informacji zwrotnej.",
     "Scrum ma trzy odpowiedzialności: Product Owner, Scrum Master, Developers.",
     "Sprint trwa najwyżej miesiąc. Obejmuje planowanie, codzienny Scrum, przegląd i retrospektywę.",
     "Kanban: pokaż pracę na tablicy i ogranicz liczbę zadań rozpoczętych jednocześnie.",
     "Retrospektywa ma sens, gdy kończy się jedną konkretną zmianą."
    ],
    "ex": [
     [
      "Wybierz podejście: (a) budowa magazynu, (b) nowa aplikacja dla klientów, (c) obsługa zgłoszeń IT.",
      "(a) kaskadowe: zmiany po starcie są drogie. (b) Scrum: potrzeby poznajesz po drodze. (c) Kanban: praca napływa stale. Możliwe są też połączenia."
     ],
     [
      "Prowadź tę naukę przez tydzień na tablicy: Do zrobienia, W toku (maks. 2), Gotowe.",
      "Na koniec odpowiedz: co pomogło, co przeszkadzało i jaką jedną rzecz zmienisz w następnym tygodniu."
     ],
     [
      "Projekt modułu: złóż kartę, zadania, harmonogram, ryzyka i plan komunikacji w jeden dokument.",
      "Lista kontrolna: mierzalny cel, zakres i wyłączenia, właściciel każdego zadania, ścieżka krytyczna, 5 ryzyk, rytm spotkań, osoba zatwierdzająca wynik."
     ]
    ],
    "links": [
     [
      "Scrum Guide 2020 po polsku (PDF)",
      "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Polish.pdf"
     ],
     [
      "Akademia PARP: „ABC Zarządzania Projektami IT”",
      "https://www.parp.gov.pl/component/content/article/85123:nowy-kurs-akademii-parp-abc-zarzadzania-projektami-it"
     ]
    ]
   },
   {
    "t": "Budżet i kontrola zmian",
    "goal": "Wyceniasz projekt z rezerwą i podejmujesz decyzje o zmianach na podstawie ich skutków.",
    "learn": [
     "Budżet składa się z kosztów zadań, rezerwy na znane ryzyka i osobnej rezerwy na niespodzianki.",
     "Wartość oczekiwana ryzyka = prawdopodobieństwo × skutek w złotych. Suma dla wszystkich ryzyk podpowiada wielkość rezerwy.",
     "Każda zmiana przechodzi tę samą drogę: opis, wpływ na czas, koszt i zakres, decyzja, aktualizacja planu.",
     "Drobne zmiany bez zapisu sumują się w duże opóźnienie. Prowadź prosty rejestr zmian.",
     "Prognoza końcowego kosztu: budżet / CPI, jeśli dotychczasowa wydajność się utrzyma."
    ],
    "code": "Wniosek o zmianę\n  Co i dlaczego:\n  Wpływ na termin:    + … dni\n  Wpływ na koszt:     + … zł\n  Co odpadnie w zamian:\n  Skutek braku zmiany:\n  Decyzja / kto / data:",
    "ex": [
     [
      "Ryzyko A: 30% szans na koszt 20 000 zł. Ryzyko B: 10% szans na 50 000 zł. Jaką rezerwę zaplanujesz?",
      "A: 0,3 × 20 000 = 6000 zł. B: 0,1 × 50 000 = 5000 zł. Razem 11 000 zł.\n\nTo średnia, a nie gwarancja: jeśli wystąpi B, rezerwa nie wystarczy. Warto uzgodnić ze sponsorem, co wtedy."
     ],
     [
      "Budżet 10 000 zł, CPI = 0,89. Ile prawdopodobnie wyniesie koszt końcowy?",
      "10 000 / 0,89 ≈ 11 236 zł, czyli około 1200 zł ponad budżet. To sygnał, by zmniejszyć zakres, zmienić sposób pracy albo poprosić o decyzję."
     ],
     [
      "Klient prosi o dodatkowy raport „przy okazji”. Wypełnij wniosek o zmianę i napisz odpowiedź w 3 zdaniach.",
      "Przykład: „Możemy dodać ten raport. Zajmie 3 dni i przesunie odbiór z 10 na 13 czerwca, chyba że zrezygnujemy z eksportu do PDF. Proszę o wybór do środy”."
     ]
    ],
    "links": [
     [
      "Akademia PARP: katalog kursów",
      "https://www.parp.gov.pl/component/site/site/kursy-online"
     ]
    ]
   },
   {
    "t": "AI w prowadzeniu projektu",
    "goal": "Przyspieszasz planowanie i raportowanie z AI, ale decyzje zostają po Twojej stronie.",
    "learn": [
     "AI dobrze robi pierwsze wersje: listę zadań, rejestr ryzyk, agendę, status z notatek.",
     "AI nie zna Twojego zespołu. Szacunki czasu zawsze potwierdź z osobą, która wykona pracę.",
     "Poproś AI o rolę sceptyka: „Wskaż, czego brakuje w tym planie i co może się nie udać”.",
     "Asystent z modułu o Claude i Copilocie może pilnować stałego formatu statusów i protokołów.",
     "Nie wklejaj ocen pracowników ani poufnych umów do niezatwierdzonych narzędzi."
    ],
    "code": "Oto cel, zakres i lista zadań projektu: \"\"\"...\"\"\"\nDziałaj jak doświadczony, sceptyczny kierownik projektu.\n1. Wypisz brakujące zadania i zależności.\n2. Podaj 5 ryzyk: przyczyna → zdarzenie → skutek.\n3. Zadaj mi 5 pytań, na które plan nie odpowiada.\nNie podawaj szacunków czasu.",
    "ex": [
     [
      "Poproś AI o krytykę swojego planu poleceniem z lekcji. Które 3 uwagi naprawdę coś zmieniają?",
      "Podziel uwagi na: przyjmuję, odrzucam (z powodem), do sprawdzenia. Jeśli wszystkie są ogólne, w danych zabrakło szczegółów projektu."
     ],
     [
      "Zrób z notatek ze spotkania protokół: decyzje, zadania, otwarte sprawy. Porównaj go ze swoimi notatkami.",
      "Sprawdź trzy rzeczy: czy każda decyzja naprawdę zapadła, czy zadanie ma jednego właściciela i czy daty są z notatek, a nie dopisane."
     ],
     [
      "Projekt modułu: zbuduj zestaw startowy projektu: karta, zadania, ryzyka, szablon statusu i protokołu.",
      "Zestaw jest gotowy, gdy przygotujesz z nim nowy projekt w mniej niż godzinę. Wypróbuj go na małym, prawdziwym przedsięwzięciu."
     ]
    ],
    "links": [
     [
      "PARP: prompty i asystenci AI (PDF, po polsku)",
      "https://redakcja.parp.gov.pl/attachments/article/88846/PARP_prompt_web_01072025.pdf"
     ],
     [
      "Scrum Guide 2020 po polsku (PDF)",
      "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Polish.pdf"
     ]
    ]
   }
  ]
 }
];
const CSV=`data,region,produkt,ilosc,cena
2026-01-05,Północ,Kurs,3,200
2026-01-12,Południe,Książka,10,50
2026-02-03,Północ,Książka,4,50
2026-02-17,Zachód,Kurs,5,200
2026-03-02,Południe,Kurs,2,200
2026-03-20,Zachód,Książka,6,50
2026-04-08,Północ,Kurs,4,200
2026-04-21,Południe,Książka,8,50`;
