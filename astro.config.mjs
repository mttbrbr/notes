import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// No client-side JavaScript: plain static HTML, sitemap generated at build time.
export default defineConfig({
  site: 'https://notes.mttbrbr.com',
  integrations: [sitemap()],
});
