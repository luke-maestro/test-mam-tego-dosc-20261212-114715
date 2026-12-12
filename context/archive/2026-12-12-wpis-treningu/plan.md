# Suma minut pod listą treningów — plan

## Overview

Strona `/` dostaje pod listą wiersz `Razem: <suma> min`, liczony z przekazanej listy; do tego starter sprawdzenia na żywo `suma`, który na prawdziwym Workerze sprawdza 200, listę i `Razem: 87 min`.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje wiersz sumy i starter; `src/odpowiedz.js` (commit `bb2b102`) zostaje bez zmian.

## Części

- Strona — `src/index.js`, `test/strona.test.js`
- Sprawdzenie na żywo — `narzedzia/`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Suma jest liczona w funkcji `strona` z argumentu `treningi`, więc dla pustej listy daje 0 — jedno miejsce, bez nowego pliku.
- Starter `suma` jest osobnym plikiem `narzedzia/na_suma.js` według wzoru `starter-na-zywo.md`, bo `na_zywo.js` jest startem kroku `strona` i jego wynik nie ma się zmienić.
- Test sumy dopisuje się do `test/strona.test.js` (jeden test dla kroku scenariusza obejmujący C1 i C2); istniejące testy zostają.
- Poprawki `src/odpowiedz.js` i `wrangler.toml` plan nie robi: C4 sprawdza autopilot na prawdziwym Workerze i dopiero błąd z niego uzasadni poprawkę.

## What We're NOT Doing

- Dopisywania treningów, zapisu i bazy.
- Sum w podziale na tydzień lub rodzaj, zmiany wyglądu listy.
- Zmian w `src/odpowiedz.js`, `wrangler.toml`, `## Wdrożenie` w `CLAUDE.md` i workflow.

## Phase 1: Wiersz sumy na stronie

**Criteria**: C1, C2

### Changes Required:

#### 1. Suma w stronie

**File**: `src/index.js`, `test/strona.test.js`
**Intent**: Funkcja `strona` dopisuje pod listą wiersz `Razem: <suma minut> min` z przekazanej listy (0 dla pustej). Test sprawdza dla dzisiejszej listy `Razem: 87 min`, dla innej listy jej sumę i dla pustej `Razem: 0 min`.

### Success Criteria:

#### Automated Verification:

- `node --test --test-name-pattern="suma"`

## Phase 2: Starter sprawdzenia na żywo `suma`

**Criteria**: C3, C4, C5, C6

### Changes Required:

#### 1. Starter i linia w CLAUDE.md

**File**: `narzedzia/na_suma.js`, `CLAUDE.md`
**Intent**: Nowy starter według wzoru `starter-na-zywo.md` (jak `narzedzia/na_zywo.js`): z `PORT` uruchamia instancję, GET `/`, wynik `przeszło` tylko przy statusie 200, liście treningów i tekście `Razem: 87 min`. W `## Sprawdzenie na żywo` w `CLAUDE.md` dochodzi linia `- suma: `node narzedzia/na_suma.js``.

### Success Criteria:

#### Automated Verification:

- `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: src/odpowiedz.js jest zmieniony przez wcześniejszy commit bb2b102 na gałęzi; ta zmiana go nie rusza
  - **Why**: kontrola zakresu widzi zmianę pliku w historii gałęzi; decyzja z góry w change.md: bb2b102 zostaje bez zmian do sprawdzenia na żywo
  - **Criteria**: C5
  - **Files**: `src/odpowiedz.js`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Wiersz sumy na stronie

#### Automated

- [x] 1.1 Test sumy minut przechodzi — 55e71ca

### Phase 2: Starter sprawdzenia na żywo `suma`

#### Automated

- [x] 2.1 Starter `suma` i pełny zestaw testów przechodzą — 2701a4f
