import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` once the domain is registered.
export default defineConfig({
  site: 'https://mylocpa.adilmansoor92.workers.dev', // keep in sync with src/config/site.ts
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you') })],
});
