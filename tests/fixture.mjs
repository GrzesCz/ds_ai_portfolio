import { test as baseTest } from '@playwright/test';
import { resolve, sep } from 'node:path';
import { base } from '../site.config.mjs';

export { expect } from '@playwright/test';

const reference = process.env.npm_lifecycle_event === 'test:baseline';
const root = resolve(reference ? process.env.REFERENCE_DIR || '.visual-reference' : '.', 'dist');

// Load the built files in a real browser without a separate preview server.
export const test = baseTest.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://portfolio.test' || !url.pathname.startsWith(base + '/')) {
        errors.push('Unexpected request: ' + url.href);
        return route.abort();
      }
      const path = decodeURIComponent(url.pathname.slice(base.length + 1));
      const file = resolve(root, path + (!path || path.endsWith('/') ? 'index.html' : ''));
      if (!file.startsWith(root + sep)) return route.abort();
      await route.fulfill({ path: file });
    });
    await use(page);
    if (errors.length) throw new Error(errors.join('\n'));
  },
});
