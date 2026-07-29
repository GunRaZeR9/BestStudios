// Writes sitemap.xml into the build output. Runs after `ng build` so the URL
// list can never drift from what was actually prerendered.
import { readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = 'https://beststudiostargumures.ro';
const DIST = join(process.cwd(), 'dist', 'best-studios', 'browser');

/** Priority by depth: the homepage outranks sections, sections outrank legal. */
const PRIORITY = {
  '/': '1.0',
  '/politica-cookies': '0.3',
  '/gdpr': '0.3',
  '/termeni-conditii': '0.3',
};

async function collect(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      routes.push(...(await collect(join(dir, entry.name), `${prefix}/${entry.name}`)));
    } else if (entry.name === 'index.html') {
      routes.push(prefix || '/');
    }
  }
  return routes;
}

const routes = (await collect(DIST)).sort();
const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${BASE}${route === '/' ? '/' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${PRIORITY[route] ?? '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

await writeFile(join(DIST, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml — ${routes.length} routes: ${routes.join(', ')}`);
