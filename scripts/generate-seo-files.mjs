/**
 * Writes robots.txt and sitemap.xml into public/ before the build.
 *
 * Both files need absolute URLs, so they are generated from VITE_SITE_URL
 * instead of being committed with a hard-coded domain.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const ROUTES = ['/', '/skills'];

function readSiteUrl() {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL;
  }

  for (const file of ['.env.local', '.env', '.env.example']) {
    try {
      const content = readFileSync(fileURLToPath(new URL(file, root)), 'utf8');
      const match = /^VITE_SITE_URL=(.+)$/m.exec(content);

      if (match?.[1]) {
        return match[1].trim();
      }
    } catch {
      // The file is optional; fall through to the next candidate.
    }
  }

  return null;
}

const siteUrl = readSiteUrl()?.replace(/\/+$/, '');

if (!siteUrl) {
  console.error('VITE_SITE_URL is not set. Copy .env.example to .env and set your domain.');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (route) => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(fileURLToPath(new URL('public/sitemap.xml', root)), sitemap);
writeFileSync(fileURLToPath(new URL('public/robots.txt', root)), robots);
console.log(`SEO files generated for ${siteUrl}`);
