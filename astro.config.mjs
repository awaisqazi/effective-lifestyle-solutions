// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Defaults are for the real domain. The GitHub Pages concept build sets
// SITE_ORIGIN, BASE_PATH and PUBLIC_CONCEPT=true in .github/workflows/deploy.yml.
const concept = process.env.PUBLIC_CONCEPT === 'true';

export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://www.effectivelifestylesolutions.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: concept ? [] : [sitemap({ filter: (p) => !/\/(404|review)\/?$/.test(p) })],
});
