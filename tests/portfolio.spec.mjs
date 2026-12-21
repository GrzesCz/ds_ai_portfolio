import { expect, test } from './fixture.mjs';
import AxeBuilder from '@axe-core/playwright';
import { base } from '../site.config.mjs';

const featured = ['LENS Scribe', 'Gabinet okulistyczny', 'Ewidencja pracowników'];
const layers = ['jobs', 'flyer', 'other'];
const slides = ['etl-rynek-pracy', 'flyer-engine', 'payslipper'];
const project = (slug) => base + '/projects/' + slug + '/';

for (const width of [390, 1440]) {
  test.describe(String(width), () => {
    test.use({ viewport: { width, height: 844 }, hasTouch: width < 500 });
    test('kolejność, nazwy, warstwy SVG i linki', async ({ page }) => {
      await page.goto('./');
      await expect(page.locator('#projekty h3')).toHaveText(featured);
      await expect(page.locator('#projekt-lens-scribe #mic')).toHaveCount(1);
      await expect(page.locator('#katalog details')).toHaveCount(4);
      await expect(page.locator('#katalog #projekt-kopi')).toHaveCount(1);
      await expect(page.locator('#caption')).toHaveText('Rynek pracy');
      await expect(page.locator('#pause')).toBeHidden();
      await expect(page.locator('#next')).toBeInViewport();
      for (const index of [0, 1, 2, 0]) {
        await expect(page.locator('#openCase')).toHaveAttribute('href', project(slides[index]));
        await expect(page.locator('#leaf')).toBeVisible({ visible: index === 1 });
        for (const [i, layer] of layers.entries()) {
          await expect(page.locator('#' + layer)).toBeVisible({ visible: i === index });
        }
        await page.locator('#next').click();
      }
      await page.locator('#prev').click();
      await expect(page.locator('#caption')).toHaveText('Rynek pracy');
    });

    test('urlop, certyfikat, kurs i powrót z katalogu', async ({ page }) => {
      await page.goto('./');
      const key = page.locator('.key20');
      if (width < 500) await key.tap();
      else await key.click();
      await expect(page.locator('#total20')).toHaveText('40 h');
      await key.press('Space');
      await expect(page.locator('#total20')).toHaveText('32 h');
      for (const id of ['#zoomCert', '#enlarge']) {
        await page.locator(id).click();
        await expect(page.locator('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.locator('dialog')).toBeHidden();
      }
      await expect(page.locator('.study a')).toHaveAttribute(
        'href',
        'https://app.imprv.ai/goal_package/5f9e6bc2-7b4b-47a1-90b4-d905796719c0',
      );
      await page.locator('#projekt-kopi summary').click();
      await page.locator('#projekt-kopi a').click();
      await page.locator('.back').click();
      await expect(page.locator('#projekt-kopi[open] a')).toBeVisible();
    });
    test('dostępność strony głównej', async ({ page }) => {
      await page.goto('./');
      await page.evaluate(() => document.fonts.ready);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)])).toEqual([]);
    });
  });
}

test('link do slajdu i odświeżenie po zmianie projektu', async ({ page }) => {
  await page.goto('./#flyerengine');
  await expect(page.locator('#caption')).toHaveText('FlyerEngine');
  await page.locator('#next').click();
  await expect(page).toHaveURL(/#projekt-payslipper$/);
  await page.reload();
  await expect(page.locator('#openCase')).toHaveAttribute('href', project('payslipper'));
  await page.locator('#openCase').click();
  await page.locator('.back').click();
  await expect(page.locator('#caption')).toHaveText('Employee Payslipper');
});

test('fiszka', async ({ page }) => {
  await page.goto('projects/fiszki-system/');
  await page.locator('.flip').click();
  await expect(page.locator('#answer')).toBeVisible();
  await expect(page.locator('#question')).toBeHidden();
  await expect(page.locator('#card-status')).toContainText('JOIN');
});

test('pauza i wznowienie', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  await page.locator('#pause').click();
  await expect(page.locator('html')).toHaveClass(/hold/);
  await page.locator('#pause').click();
  await expect(page.locator('html')).not.toHaveClass(/hold/);
});

test.describe('bez JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('dostęp do projektów z karuzeli', async ({ page }) => {
    await page.goto('./');
    for (const slug of slides)
      await expect(page.locator('.hero a[href="' + project(slug) + '"]')).toBeVisible();
  });
});
