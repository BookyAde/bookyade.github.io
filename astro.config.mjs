import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages user site: served from the domain root.
export default defineConfig({
  site: 'https://bookyade.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/lab/') })],
  image: { responsiveStyles: false },
});
