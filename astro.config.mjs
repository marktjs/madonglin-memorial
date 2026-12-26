import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rehypeBasePath } from './src/utils/rehype-base-path.mjs';

const site = process.env.SITE_URL || 'https://madonglin.syson.top';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [[rehypeBasePath, base]],
  },
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
