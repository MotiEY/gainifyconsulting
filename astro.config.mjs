import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { lastmodFor } from './scripts/lastmod.mjs';

export default defineConfig({
  site: 'https://motisadot.com',
  integrations: [
    sitemap({
      // /derech is shared by link only and kept out of the sitemap
      filter: (page) => !page.endsWith('/derech/'),
      serialize(item) {
        const lastmod = lastmodFor(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
