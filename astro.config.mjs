// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sandy98.github.io',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: false,
    },
  },
  redirects: {
    '/presentation/2013/03/22/cold-reboot': '/posts/cold-reboot/',
    '/education/2013/03/23/great-lecture-by-sugata-mitra': '/posts/great-lecture-by-sugata-mitra/',
    '/public/mystuff': '/projects/',
  },
});
