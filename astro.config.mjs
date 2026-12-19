import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = 'https://www.rentroxitsolutions.com';
const EXCLUDED_PATHS = new Set([
  '/thank-you/',
  '/thank-you',
  '/404/',
  '/404',
  '/styleguide/',
  '/styleguide',
  '/get-a-quote/',
  '/get-a-quote',
]);

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !EXCLUDED_PATHS.has(pathname);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
