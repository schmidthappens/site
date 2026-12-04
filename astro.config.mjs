// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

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
  // Tailwind only feeds the shadcn/ui islands (see src/styles/ui.css); the site's own CSS stays as it is.
  vite: { plugins: [tailwindcss()] },
  integrations: [devPages, react(), mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
});
