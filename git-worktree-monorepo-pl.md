# Git worktree w monorepozytorium

**W pierwszym oknie IDE pracujesz nad kodem. W drugim uruchamiasz projekt z innej gałęzi.** W obu katalogach masz całe monorepozytorium. Przy każdym zadaniu wybierasz, który projekt otworzyć z którego katalogu.

## Gdzie pracować i skąd uruchamiać projekty

```text
~/Development/
├── project/                          ← katalog główny monorepozytorium, Twoja gałąź
│   ├── [rozwijany projekt]/          ← tutaj zmieniasz kod i sprawdzasz efekt
│   └── [projekt do uruchomienia]/
└── project-shared/                   ← osobny worktree do uruchamiania projektu
    ├── [rozwijany projekt]/
    └── [projekt do uruchomienia]/    ← stąd uruchamiasz potrzebną wersję
```

W nawiasach kwadratowych podano role projektów. Nie musisz zmieniać nazw katalogów na dysku.

| Zadanie | Projekt, który rozwijasz · okno 1 | Projekt, który tylko uruchamiasz · okno 2 | Gałąź do uruchomienia |
|---|---|---|---|
| Pracujesz nad frontendem | `project/frontend/` | `project-shared/backend/` | `shared-backend` |
| Pracujesz nad backendem | `project/backend/` | `project-shared/frontend/` | `shared-frontend` |

W poleceniach zastąp `task-my-feature` nazwą swojej gałęzi, a `BRANCH_TO_RUN` nazwą istniejącej gałęzi, z której chcesz uruchomić projekt. Nazwę gałęzi wstaw bez prefiksu `origin/`. W ten sposób z `origin/BRANCH_TO_RUN` otrzymasz na przykład `origin/shared-backend`. Nazwy gałęzi w tabeli są przykładowe.

## 1. Utwórz własną gałąź w `project/`

Jeśli jesteś już na swojej gałęzi, przejdź do kroku 2. Jeśli zaczynasz nowe zadanie, otwórz terminal w pierwszym oknie IDE i wykonaj poniższe polecenia w katalogu głównym monorepozytorium.

```bash
git checkout main
git pull --ff-only origin main
git checkout -b task-my-feature
```

`git checkout -b` tworzy gałąź na podstawie bieżącego commita. Jeśli nie udało się zaktualizować gałęzi `main`, pomiń trzecie polecenie.

Możesz też utworzyć gałąź bezpośrednio z `origin/main`. Wtedy pomiń powyższy blok i wykonaj `git fetch origin`, a następnie `git switch --no-track -c task-my-feature origin/main`.

## 2. Utwórz katalog do uruchamiania projektu

Ten krok wykonujesz tylko raz. Jeśli katalog `project-shared/` już istnieje i został utworzony za pomocą `git worktree`, użyj go ponownie. W kroku 4 znajdziesz instrukcję aktualizacji lub zmiany gałęzi.

W terminalu pierwszego okna wykonaj poniższe polecenia w katalogu `project/`.

```bash
git fetch origin
git worktree add --detach ../project-shared origin/BRANCH_TO_RUN
```

- **`../project-shared` określa ścieżkę na dysku.** `..` oznacza katalog nadrzędny względem `project/`. Git utworzy w nim zwykły katalog `project-shared/`. Jeśli wybierzesz inną nazwę, użyj jej również w kolejnych poleceniach.
- **`origin/BRANCH_TO_RUN` określa wersję plików.** Git użyje najnowszego pobranego commita ze wskazanej gałęzi.
- **`--detach`** pozwala przejść do tego commita bez tworzenia lokalnej gałęzi. W drugim oknie IDE możesz zobaczyć komunikat `detached HEAD` lub identyfikator commita.

Oba katalogi korzystają ze wspólnej historii Git. Ich pełne ścieżki sprawdzisz poleceniem `git worktree list`.

## 3. Otwórz projekty w IDE

1. **Okno 1 · praca nad kodem.** Pozostaw otwarty katalog `project/`. Tutaj edytujesz, uruchamiasz i debugujesz projekt, nad którym pracujesz.
2. **Okno 2 · uruchamianie.** Wybierz **Plik → Otwórz** i otwórz `project-shared/` w nowym oknie. Jeśli w IDE otwierasz każdy projekt osobno, wybierz podkatalog z trzeciej kolumny tabeli.
3. W drugim oknie wybierz konfigurację uruchamiania. Upewnij się, że korzysta z kodu w `project-shared/`. Przy pierwszym uruchomieniu sprawdź ścieżki do katalogu roboczego i pliku `.env`. W razie potrzeby zainstaluj zależności.
4. Kliknij **Run** lub **Debug**. Następnym razem możesz otworzyć ten sam projekt z listy ostatnio otwieranych projektów.

## 4. Zaktualizuj wersję lub zmień gałąź, z której uruchamiasz projekt

W **drugim oknie** zatrzymaj proces przyciskiem **Stop**. Pozostaw projekt otwarty. Upewnij się, że wbudowany terminal jest w katalogu `project-shared/` lub w jednym z jego podkatalogów.

```bash
git fetch origin
git switch --detach origin/BRANCH_TO_RUN
```

Aby zaktualizować projekt, podaj tę samą gałąź co w kroku 2. Jeśli chcesz uruchomić wersję z innej gałęzi, wpisz jej nazwę. W trybie `--detach` Git nie śledzi automatycznie gałęzi źródłowej.

`fetch` pobiera commity, a `switch` aktualizuje pliki całego monorepozytorium w `project-shared/`. Twoja gałąź i pliki w `project/` pozostaną bez zmian. Po aktualizacji uruchom wybrany projekt w IDE.

Możesz też wykonać aktualizację **z pierwszego okna** w katalogu `project/`. Po `git fetch origin` wykonaj `git -C ../project-shared switch --detach origin/BRANCH_TO_RUN`. Dzięki opcji `-C` Git wykona polecenie w sąsiednim katalogu. Wybierz jeden z tych dwóch sposobów.

## 5. Wyślij zmiany do przeglądu

Wróć do **pierwszego okna**, do katalogu głównego `project/` na swojej gałęzi. Polecenie `git add .` doda do indeksu zmiany ze wszystkich projektów w `project/`. Nie obejmie sąsiedniego katalogu `project-shared/`.

```bash
git add .
git commit -m "Opis zmian"
git push origin task-my-feature
```

Utwórz PR z gałęzi `task-my-feature` do `main`. Nie musisz scalać gałęzi, z której uruchamiasz drugi projekt, ze swoją gałęzią.

Jeśli chcesz dodać tylko zmiany w projekcie, nad którym pracujesz, zamiast `git add .` użyj `git add -- frontend/` lub `git add -- backend/`. Przed wykonaniem commita możesz sprawdzić listę przygotowanych plików poleceniem `git diff --cached --name-only`.

## 6. Zachowaj lub usuń katalog do uruchamiania projektu

**Do kolejnego zadania** możesz zachować `project-shared/` na dysku. Utwórz własną gałąź zgodnie z krokiem 1 i wybierz wersję do uruchomienia zgodnie z krokiem 4. Jeśli projekty zamieniły się rolami, otwórz odpowiednie katalogi zgodnie z tabelą.

**Aby usunąć katalog**, zatrzymaj proces, zachowaj kopie potrzebnych plików lokalnych z `project-shared/`, w tym `.env`, i zamknij drugie okno IDE. W katalogu `project/` wykonaj poniższe polecenie.

```bash
git worktree remove ../project-shared
```

Git usunie katalog `project-shared/`. Twoja gałąź oraz zdalna gałąź, z której uruchamiasz drugi projekt, pozostaną bez zmian.
