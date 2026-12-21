import { site, base } from './site.config.mjs';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site,
  base,
  output: 'static',
});
