import { expect, test } from './fixture.mjs';
import { readdirSync } from 'node:fs';

const projects = readdirSync('src/pages/projects').filter((name) => name.endsWith('.astro'));
const routes = [
  ...projects.map((name) => 'projects/' + name.replace('.astro', '/')),
  'projects/flyer-engine/prospekt/',
  '404.html',
];

async function ready(page, path) {
  await page.goto(path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager';
        return image.decode();
      }),
    );
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}
for (const width of [320, 370, 390, 620, 720, 900, 1024, 1440, 1920]) {
  test.describe(String(width), () => {
    test.use({ viewport: { width, height: width <= 390 ? 844 : width === 1024 ? 768 : 900 } });
    test('strona główna', async ({ page }) => {
      await ready(page, './');
      await expect(page).toHaveScreenshot('home-' + width + '.png', { fullPage: true });
    });
    if (![390, 1440].includes(width)) return;
    for (const route of routes) {
      test(route, async ({ page }) => {
        await ready(page, route);
        await expect(page).toHaveScreenshot(route.replaceAll('/', '-') + width + '.png', {
          fullPage: true,
        });
      });
    }
    test('pozostałe slajdy i stany interaktywne', async ({ page }) => {
      await ready(page, './');
      for (const name of ['flyer', 'payroll']) {
        await page.locator('#next').click();
        await expect(page.locator('.showcase')).toHaveScreenshot(name + '-' + width + '.png');
      }
      await page.locator('.key20').click();
      await expect(page.locator('#kadry')).toHaveScreenshot('urlop-' + width + '.png');
      await page.locator('.courses summary').click();
      await expect(page.locator('.courses')).toHaveScreenshot('courses-' + width + '.png');
      await page.locator('#zoomCert').click();
      await expect(page.locator('dialog')).toHaveScreenshot('cert-' + width + '.png');
    });
  });
}
