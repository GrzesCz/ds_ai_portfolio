import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

import { site, base } from '../site.config.mjs';
const root = new URL(base + '/', site);
const pages = readdirSync('dist', { recursive: true }).filter((name) =>
  /(^|[\\/])index\.html$|^404\.html$/.test(name),
);
assert(pages.includes('index.html') && pages.includes('404.html'));

const home = readFileSync(join('dist', 'index.html'), 'utf8');
const ids = Array.from(home.matchAll(/ id="projekt-([^"]+)"/g), (match) => match[1]);
const slugs = pages
  .map((path) => path.replaceAll('\\', '/').match(/^projects\/([^/]+)\/index\.html$/)?.[1])
  .filter(Boolean);
assert.deepEqual(
  ids.sort(),
  slugs.sort(),
  'Każdy projekt musi wystąpić dokładnie raz w karuzeli, realizacjach lub katalogu.',
);

const sitemap = readFileSync(join('dist', 'sitemap.xml'), 'utf8');
const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
const publicPages = pages
  .filter((name) => name !== '404.html')
  .map((name) => new URL(name.replaceAll('\\', '/').replace(/index\.html$/, ''), root).href);
assert.deepEqual(
  locations.sort(),
  publicPages.sort(),
  'Mapa strony musi zawierać wszystkie publiczne strony.',
);

const checked = new Set();
for (const name of pages) {
  const page = new URL(name.replaceAll('\\', '/'), root);
  const html = readFileSync(join('dist', name), 'utf8');
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, name);
  const pageIds = Array.from(html.matchAll(/ id="([^"]+)"/g), (match) => match[1]);
  assert.equal(new Set(pageIds).size, pageIds.length, name + ' — powtórzony identyfikator');
  for (const [image] of html.matchAll(/<img [^>]+>/g)) {
    assert.match(image, / alt="/, name);
    for (const attr of ['width', 'height']) {
      assert.match(image, new RegExp(' ' + attr + '="[1-9][0-9]*"'), name);
    }
  }
  for (const [, path] of html.matchAll(/<(?:a|link|img|script) [^>]*?\b(?:src|href)="([^"]+)"/g)) {
    const url = new URL(path, page);
    if (url.origin !== root.origin || checked.has(url.href)) continue;
    assert(url.pathname.startsWith(root.pathname), name + ' → ' + path);
    let file = join('dist', decodeURIComponent(url.pathname.slice(root.pathname.length)));
    if (statSync(file).isDirectory()) file = join(file, 'index.html');
    assert(statSync(file).size > 0, name + ' → ' + path);
    if (url.hash && file.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      assert(readFileSync(file, 'utf8').includes('id="' + id + '"'), name + ' → ' + path);
    }
    checked.add(url.href);
  }
}
console.log('Sprawdzone strony i adresy wewnętrzne', pages.length, checked.size);
