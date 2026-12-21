# Grzegorz Czopiński · portfolio

[Zobacz stronę](https://grzescz.github.io/ds_ai_portfolio/) z projektami inżynierii danych, BI, AI i automatyzacji. Portfolio działa jako statyczna strona Astro na GitHub Pages.

## Uruchomienie lokalne

Wymagany jest Node.js 22.12 lub nowszy oraz npm.

```sh
npm ci
npm run dev
```

Otwórz adres podany przez Astro ze ścieżką `/ds_ai_portfolio/`. Przed publikacją zbuduj stronę, sprawdź odnośniki i obejrzyj wygenerowaną wersję.

```sh
npm run build
npm run check:site
npm run preview
```

## Aktualizacja treści

- W `src/data/projects.ts` są nazwy, daty, statusy i kolejność projektów. Pole `placement` przypisuje każdy projekt do jednej sekcji strony głównej. Karuzela, wybrane realizacje i katalog mają rozłączne listy.
- Każda podstrona w `src/pages/projects/` używa wspólnego układu `ProjectLayout.astro`. Wartość `slug` musi odpowiadać nazwie pliku i wpisowi w danych.
- W `src/components/art/` są ilustracje SVG. Zrzuty aplikacji w `public/screens/` przedstawiają dane demonstracyjne.
- W `src/data/inwestycje.json` są fikcyjne kwoty w jednostkach po 100 tys. zł. Komponent `Budget.astro` pokazuje je w mln zł. Po zmianie danych trzeba też zaktualizować osobny projekt w `public/inwestycje-power-bi.zip`.
- Pliki do pobrania, lokalne fonty i grafika udostępniania 1200 × 630 znajdują się w `public/`.

## Publikacja

Po zmianie gałęzi `main` GitHub Actions buduje stronę i sprawdza nagłówki, odnośniki wewnętrzne, kotwice i zasoby. Po pomyślnym przejściu kontroli publikuje zawartość `dist/`. Konfiguracja wdrożenia znajduje się w `.github/workflows/deploy.yml`.
