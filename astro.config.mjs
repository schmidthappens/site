// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// dev-only pages (colophon, imprint, privacy): served by `astro dev`, not built for publishing
const devPages = {
  name: 'dev-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      for (const page of ['colophon', 'imprint', 'privacy']) injectRoute({ pattern: `/${page}/`, entrypoint: `./src/dev/${page}.astro` });
    },
  },
};

export default defineConfig({
  site: 'https://schmidthappens.de',
  trailingSlash: 'always',
  integrations: [devPages, mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
});
