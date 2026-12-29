import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_UPDATED = '2026-12-29T12:00:00.000Z';

function blogLastmod(slug) {
  const file = path.resolve(`./src/content/blog/${slug}.md`);
  if (!fs.existsSync(file)) return SITE_UPDATED;
  const text = fs.readFileSync(file, 'utf8');
  const updated = text.match(/updatedDate:\s*"([^"]+)"/);
  const published = text.match(/pubDate:\s*"([^"]+)"/);
  const day = updated?.[1] || published?.[1];
  return day ? `${day}T12:00:00.000Z` : SITE_UPDATED;
}

const MAIN_SERVICES = new Set([
  '/',
  '/fonoaudiologa-amamentacao-campinas/',
  '/consultoria-amamentacao-campinas/',
  '/teste-da-linguinha-campinas/',
  '/pos-frenotomia-campinas/',
  '/consulta-pre-natal-amamentacao-campinas/',
  '/guia-gestantes-amamentacao/',
  '/sobre-dra-guaciara/',
  '/contato/',
  '/mentoria-e-supervisao/',
]);

export default defineConfig({
  site: 'https://amamentacao.doutoraescola.com.br',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const url = new URL(item.url);
        const pathname = url.pathname;
        const blogMatch = pathname.match(/^\/blog\/([^/]+)\/$/);
        item.lastmod = blogMatch ? blogLastmod(blogMatch[1]) : SITE_UPDATED;
        if (pathname === '/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (MAIN_SERVICES.has(pathname)) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (pathname.startsWith('/blog/') && pathname !== '/blog/') {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else if (
          pathname === '/politica-de-privacidade/' ||
          pathname === '/termos-de-uso/' ||
          pathname === '/politica-editorial/'
        ) {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        } else {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
