# Grzegorz Czopiński · portfolio

[Zobacz stronę](https://grzescz.github.io/ds_ai_portfolio/) z projektami inżynierii danych, BI, AI i automatyzacji. Portfolio działa jako statyczna strona Astro na GitHub Pages.

## Uruchomienie lokalne

Wymagany jest Node.js 22.12 lub nowszy oraz npm.

```sh
npm ci
npm run dev
```

Otwórz adres podany przez Astro ze ścieżką `/ds_ai_portfolio/`. Podgląd wersji produkcyjnej uruchomisz po zbudowaniu strony.

```sh
npm run check
npm run build
npm run check:site
npm run preview
```

## Aktualizacja treści

- W `src/data/projects.ts` są nazwy, daty, statusy i kolejność projektów. Pole `placement` przypisuje każdy projekt do jednej sekcji strony głównej. Karuzela, wybrane realizacje i katalog mają rozłączne listy.
- Każda podstrona w `src/pages/projects/` używa wspólnego układu `ProjectLayout.astro`. Wartość `slug` musi odpowiadać nazwie pliku i wpisowi w danych.
- Kursy i wyróżnienia są w `src/data/certificates.ts`. Wspólne adresy buduje `src/lib/links.ts`, a domenę i ścieżkę bazową definiuje `site.config.mjs`.
- W `src/components/art/` są ilustracje SVG. Zrzuty aplikacji w `public/screens/` przedstawiają dane demonstracyjne.
- Pliki do pobrania, lokalne fonty i grafika udostępniania 1200 × 630 znajdują się w `public/`.

## Testy w przeglądarce

Playwright porównuje wygląd z zaakceptowaną wersją portfolio. Przy pierwszym uruchomieniu przygotuj tę wersję w osobnym katalogu. Ten sam identyfikator wersji jest w `.github/workflows/deploy.yml`.

```sh
git worktree add --detach .visual-reference 45090933394baf990190009f6e1eb0ae746aa05e
npm --prefix .visual-reference ci
npm --prefix .visual-reference run build
npx playwright install chromium
npm run test:baseline
npm run verify
```

Przy kolejnych zmianach wystarczy `npm run verify`. Po zmianie przeglądarki, systemu lub fontów ponownie wykonaj `npm run test:baseline`. Wzorzec powstaje z plików `.visual-reference/dist/`, a testy sprawdzają `dist/`. Można wskazać inny katalog referencyjny zmienną `REFERENCE_DIR`. Ustawienie `PW_CHANNEL=chrome` pozwala użyć zainstalowanego Chrome w obu przebiegach.

- `npm run check` sprawdza typy. Wersja `@astrojs/language-server` jest przypięta w `package.json` z powodu błędu `convertToTsx` przy sprawdzaniu plików Astro na Windows.
- `npm run check:site` po kompilacji kontroluje m.in. kompletność mapy strony, brak powtórzeń projektów, nagłówki, obrazy, kotwice i zasoby lokalne.
- `npm test` sprawdza widoki strony i podstron, karuzelę, interakcje, dostępność strony głównej i odnośniki bez JavaScriptu. Różnice i ślady wykonania trafiają do `test-results/`.

## Publikacja

GitHub Actions sprawdza zmiany w pull requestach do `main` oraz po wypchnięciu gałęzi `refactor/**` i `main`. Publikacja na GitHub Pages następuje wyłącznie z `main` po przejściu wszystkich kontroli. Przy celowej zmianie wyglądu najpierw obejrzyj różnice. Dopiero po akceptacji zaktualizuj identyfikator wersji referencyjnej w konfiguracji i powyższej instrukcji oraz przebuduj wzorzec.
