import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { assets: 'assets' },
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-CO' } } })],
  vite: { plugins: [tailwindcss()] },
});
