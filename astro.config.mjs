import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vllllad-design.github.io',
  integrations: [sitemap()],
});
