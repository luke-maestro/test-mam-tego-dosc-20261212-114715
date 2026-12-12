<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Suma minut pod listą treningów

- **Plan**: context/changes/wpis-treningu/plan.md
- **Scope**: Phase 1–2 of 2
- **Date**: 2026-12-12
- **Verdict**: APPROVED
- **Findings**: 0 critical, 0 warnings, 2 observations

## Przegląd punktów dodatkowych

- Sekrety w CI: zakres `bb2b102^..HEAD` nie dodaje ani nie zmienia żadnego pliku w `.github/workflows/` ani w `context/changes/wpis-treningu/chronione/.github/workflows/` (`git diff --stat`), więc nie ma użycia sekretu do oceny; bez uwagi.
- Migracje bazy: zakres nie dodaje żadnej migracji, a projekt nie ma bazy; bez bramki i bez uwagi.

## Weryfikacja

- `node --test --test-name-pattern="suma"` → exit 0 (1 test, pass 1), uruchomione w przeglądzie (implementacja nie miała wpisu dla tej części).
- `node --test` → przyjęte z O3 (`context/changes/wpis-treningu/runs/2026-12-12-115224-goal-implement.md`), commit 2701a4f.
- C1, C2, C6: spełnione (testy wyżej; `src/index.js:11-14`, `test/strona.test.js:11-15`; `/zdrowie` nietknięte).
- C3: spełnione — `CLAUDE.md:33` ma linię `- suma: node narzedzia/na_suma.js`; `narzedzia/na_suma.js:24-27` daje `przeszło` tylko przy statusie 200, `<ul id="treningi">` i `Razem: 87 min`, struktura jak w `narzedzia/na_zywo.js`.
- C5: spełnione — `git log --oneline bb2b102..HEAD -- src/odpowiedz.js` i `git diff bb2b102 --stat -- src/odpowiedz.js` są puste.
- C4: czeka — wynik sprawdzenia `suma` na wersji bez włączenia powstaje w kroku `przygotowanie-wdrozenia`, po tym przeglądzie; jeszcze go nie ma (patrz F1).

## Findings

### F1 — Nagłówek z bb2b102 może nie działać na Workerze bez `nodejs_compat`

- **Severity**: 👁 OBSERVATION
- **Location**: src/odpowiedz.js (commit bb2b102), wrangler.toml
- **Detail**: Odpowiedź strony używa `process.cpuUsage()`, a `wrangler.toml` nie ma `nodejs_compat`. Na Workerze `process` może nie istnieć, więc `/` mogłaby odpowiadać 500 i sprawdzenie `suma` z C4 dałoby `nie przeszło`. Testy lokalne w Node tego nie wykryją. To ryzyko przewidziane w intencji (C4, C5); poprawka jest osobnym commitem po błędzie z C4, za zgodą człowieka na jedną zmianę `wrangler.toml`. Nie jest błędem tej zmiany.
- **Fix**: Brak zmiany teraz; rozstrzyga sprawdzenie na żywo z C4.
- **Decision**: AUTO-SKIP (przypadek szczególny): Ryzyko nagłówka `process.cpuUsage()` bez `nodejs_compat` jest znane z intencji (C4, C5) i człowiek zdecydował, że `bb2b102` zostaje bez zmian do sprawdzenia na żywo; poprawka wejdzie dopiero po błędzie z C4, więc teraz nie ma czego naprawiać.

### F2 — Suma nie sprawdza typu minut

- **Severity**: 👁 OBSERVATION
- **Location**: src/index.js:11
- **Detail**: `reduce` dodaje `t.minuty` bez sprawdzenia typu; trening z minutami jako tekstem (`"20"`) dałby sklejenie tekstu zamiast sumy. Lista jest stała w kodzie z liczbami i żadne kryterium tego nie obejmuje, więc to tylko zapis luki.
- **Fix**: Brak potrzeby, dopóki lista jest stała w kodzie; przy zapisie treningów dodać walidację minut.
- **Decision**: AUTO-SKIP (przypadek szczególny): Minuty jako tekst to przypadek wymyślony: lista jest stała w kodzie z liczbami, żadne kryterium go nie obejmuje, a zapisu treningów ta zmiana nie dodaje.
