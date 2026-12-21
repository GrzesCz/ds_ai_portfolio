const records = [
  {
    slug: 'etl-rynek-pracy',
    placement: 'hero',
    layer: 'jobs',
    blurb: 'Kilka tysięcy ofert dziennie w jednym formacie.',
    heading: ['Rynek', 'pracy'],
    status: 'GOTOIT · projekt zespołowy',
    period: 'marzec – czerwiec 2025',
    stack: 'Python / Dramatiq / Redis / PostgreSQL',
    summary:
      'W ramach projektu edukacyjnego zbudowaliśmy w chmurze system do pobierania i porządkowania ofert pracy. Zajmowałem się kolejką zadań, wdrożeniami i zużyciem pamięci.',
    result: 'Kilka tysięcy ofert dziennie w jednym formacie, dostępnych dla zespołów przez API.',
  },
  {
    slug: 'flyer-engine',
    placement: 'hero',
    layer: 'flyer',
    blurb: 'Skład gazetki w 10 minut przy gotowych zdjęciach.',
    heading: ['Flyer', 'Engine'],
    joined: true,
    status: 'Handel · produkcja',
    period: 'od maja 2026',
    stack: 'Python / FastAPI / React / PostgreSQL',
    summary:
      'Od listy produktów do gotowej gazetki A3. System pobiera ceny ze sklepu, dopasowuje zdjęcia po kodach PLU i przygotowuje pliki do druku.',
    result:
      'W tym sklepie skład gazetki zajmuje teraz 10 minut zamiast całego dnia. To wynik stałego operatora przy produktach, które mają już zdjęcia w bazie.',
  },
  {
    slug: 'payslipper',
    placement: 'hero',
    layer: 'other',
    blurb: 'Od arkusza do wysyłki pasków płac w kilka minut.',
    heading: ['Employee', 'Payslipper'],
    status: 'Płace · projekt komercyjny',
    period: 'czerwiec 2025',
    stack: 'Python / Pandas / Flask',
    summary:
      'Współtworzyłem aplikację, która z arkusza Excel przygotowuje indywidualne paski płac w PDF i wysyła je do pracowników.',
    result: 'Kilka minut zamiast kilku godzin pracy działu kadr.',
  },
  {
    slug: 'lens-scribe',
    placement: 'featured',
    heading: ['LENS', 'Scribe'],
    status: 'AI · wdrożony moduł',
    period: 'wrzesień – listopad 2026',
    stack: 'FastAPI / React / PostgreSQL / Playwright',
    summary:
      'Lekarz dyktuje przebieg wizyty. Model proponuje treść pustych pól i zachowuje wcześniejsze wpisy. Lekarz poprawia szkic i zatwierdza dokument.',
    result: 'Best Project na kursie 10xDevs 4.0 za własny pomysł i jakość realizacji.',
  },
  {
    slug: 'gabinet-okulistyczny',
    placement: 'featured',
    heading: ['Gabinet', 'okulistyczny'],
    status: 'Medycyna · produkcja',
    period: 'od 2020',
    stack: 'PHP / MySQL / JavaScript',
    summary:
      'Połączyłem rejestrację, kartotekę pacjentów i płatności w aplikacji działającej na prywatnym serwerze gabinetu.',
    result: 'Lekarz ma dostęp do historii pacjenta, a system rozlicza wizyty i wystawia faktury.',
  },
  {
    slug: 'ewidencja-pracownikow',
    placement: 'featured',
    heading: ['Ewidencja', 'pracowników'],
    status: 'Kadry · produkcja',
    period: 'od 2023',
    stack: 'PHP / MariaDB / Bootstrap',
    summary:
      'Połączyłem grafik zmian, nieobecności i ewidencję godzin. System blokuje wpisanie na zmianę osoby na urlopie i przypomina kadrom o terminach badań, szkoleń BHP i umów.',
    result: 'Sześć sklepów korzysta ze wspólnej listy płac.',
  },
  {
    slug: 'kopi',
    placement: 'catalog',
    heading: ['System', 'KOPI'],
    status: 'GDDKiA · wdrożenie',
    period: 'październik 2018 – czerwiec 2021',
    stack: 'PHP / MySQL / JavaScript',
    summary:
      'Zaprojektowałem elektroniczny obieg wniosków między departamentami. Autor widzi, na jakim etapie jest dokument i na czyją decyzję czeka.',
    result: 'Kilka departamentów przeszło z papierowych wniosków na wspólny system.',
  },
  {
    slug: 'sklep-spozywczy',
    placement: 'catalog',
    heading: ['Pomocnik', 'dla sklepu'],
    status: 'Handel · produkcja',
    period: '2024 – 2025',
    stack: 'PHP / MySQL / OpenAI API',
    summary: 'Połączyłem analizę sprzedaży z prognozą popytu dla poszczególnych towarów.',
    result: 'Przed złożeniem zamówienia sklep może porównać sugerowane ilości z historią sprzedaży.',
  },
  {
    slug: 'fiszki-system',
    placement: 'catalog',
    heading: ['Fiszki', 'edukacyjne'],
    status: 'Nauka · zakończony',
    period: 'marzec – czerwiec 2026',
    stack: 'Astro / TypeScript / Discord API',
    summary: 'Zaprojektowałem fiszki z powtórkami interwałowymi i przypomnieniami na Discordzie.',
    result: 'Aplikacja podpowiada, do których pytań warto dziś wrócić.',
  },
  {
    slug: 'lens-system',
    placement: 'catalog',
    heading: ['LENS', 'System'],
    status: 'Medycyna · w rozwoju',
    period: 'od czerwca 2026',
    stack: 'Prototyp / Formularz wizyty / UX',
    summary:
      'Projektuję następcę systemu gabinetowego. Sprawdzam układ karty wizyty i sposób wprowadzania danych dla każdego oka.',
    result: 'LENS Scribe to osobny moduł dyktowania, przygotowany z myślą o późniejszej integracji.',
  },
] as const;
export const projects = records.map((project) => ({
  ...project,
  name: project.heading.join('joined' in project ? '' : ' '),
}));
export const slides = projects
  .filter((project) => project.placement === 'hero')
  .map(({ name, status, slug, layer, blurb }) => ({ name, status, slug, layer, blurb }));
export type Slide = (typeof slides)[number];
export type ProjectSlug = (typeof projects)[number]['slug'];
export function projectInfo(slug: ProjectSlug) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) throw new Error('Nieznany projekt ' + slug);
  return { ...projects[index], next: projects[(index + 1) % projects.length], anchor: 'projekt-' + slug };
}
