import { defineConfig } from '@playwright/test';
import { base } from './site.config.mjs';

const reference = process.env.npm_lifecycle_event === 'test:baseline';
const baseURL = 'http://portfolio.test' + base + '/';
export default defineConfig({
  testDir: './tests',
  workers: 2,
  reporter: 'list',
  timeout: 60000,
  snapshotPathTemplate: '{testDir}/../.visual-baseline/{arg}{ext}',
  updateSnapshots: reference ? 'all' : 'none',
  expect: {
    timeout: 20000,
    toHaveScreenshot: { animations: 'disabled', maxDiffPixels: 0, threshold: 0.005 },
  },
  use: {
    baseURL,
    reducedMotion: 'reduce',
    channel: process.env.PW_CHANNEL || undefined,
    trace: 'retain-on-failure',
  },
});
