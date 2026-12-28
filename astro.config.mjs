import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import {
  remarkNoHtml,
  remarkSiteLinks,
  rehypeSections,
  rehypeTables,
  rehypeSafeLinks,
} from './src/lib/markdown-plugins.mjs';
import { sitemapFilter } from './src/lib/sitemap-filter.mjs';

export default defineConfig({
  site: 'https://fdestories.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), sitemap({ filter: sitemapFilter })],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    syntaxHighlight: false,
    remarkPlugins: [remarkNoHtml, remarkSiteLinks],
    rehypePlugins: [rehypeSections, rehypeTables, rehypeSafeLinks],
  },
});
