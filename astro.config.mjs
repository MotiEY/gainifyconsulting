import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { lastmodFor } from './scripts/lastmod.mjs';

export default defineConfig({
  site: 'https://motisadot.com',
  integrations: [
    sitemap({
      // static page in public/moti (a self-contained chat page, not an Astro route)
      customPages: ['https://motisadot.com/moti/'],
      // /derech is shared by link only and kept out of the sitemap
      filter: (page) => !page.endsWith('/derech/'),
      serialize(item) {
        const lastmod = lastmodFor(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
