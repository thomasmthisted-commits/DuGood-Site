// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Endereço público do site (canonical, og:image, sitemap). O www e o workers.dev levam para cá (src/worker.js).
const site = process.env.SITE_URL ?? 'https://dugood-parceiros.com.br';

// lastmod dos artigos: a data de atualização (ou de publicação) do frontmatter, para o Google saber o que mudou
const dataDosArtigos = Object.fromEntries(
  readdirSync('src/content/blog')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const texto = readFileSync(`src/content/blog/${f}`, 'utf-8');
      const data = (campo) => texto.match(new RegExp(`^${campo}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
      return [`/blog/${f.replace(/\.md$/, '')}`, data('atualizado') ?? data('publicado')];
    }),
);

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (pagina) => !pagina.includes('/obrigado'),
      // Artigos com a data deles; as outras páginas, com a data do build (o conteúdo é publicado junto)
      serialize(item) {
        const data = dataDosArtigos[new URL(item.url).pathname];
        return { ...item, lastmod: data ? new Date(`${data}T12:00:00-03:00`).toISOString() : new Date().toISOString() };
      },
    }),
  ],
});
