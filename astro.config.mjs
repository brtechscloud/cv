// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL?.trim() || 'https://cv.brtechs.ro',
  integrations: [sitemap({ filter: (page) => ['/en/', '/ro/'].includes(new URL(page).pathname) })],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    format: 'directory'
  }
});
