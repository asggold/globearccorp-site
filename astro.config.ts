import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live site runs at the root of www.globearccorp.com. For a preview on
// asggold.github.io/globearccorp-site, the deploy workflow sets SITE_URL and SITE_BASE.
const siteUrl = process.env.SITE_URL || 'https://www.globearccorp.com';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: siteUrl,
  base,
  srcDir: './',
  // The Security page stays reachable (and is listed in security.txt) but is kept out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/security\/?$/.test(page) })],
  // Old Google Sites addresses, so existing links and search results still work.
  redirects: {
    '/globearccorp-homepage': '/',
    '/blog-posts': '/journal',
  },
  vite: { plugins: [tailwindcss()], optimizeDeps: { include: ['number-flow'] } },
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  fonts: [
    {
      provider: fontProviders.fontshare(),
      name: 'Cabinet Grotesk',
      cssVariable: '--font-display-face',
      weights: [500, 700, 800],
      styles: ['normal'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontshare(),
      name: 'General Sans',
      cssVariable: '--font-body-face',
      weights: [400, 500, 600],
      styles: ['normal'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono-face',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
});
