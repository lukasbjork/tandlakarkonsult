// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // [ÄNDRA: riktig domän — uppdatera när domänen är kopplad]
  site: 'https://www.tandlakarkonsult.se',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // 404-sidan ska inte med i sitemap
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
