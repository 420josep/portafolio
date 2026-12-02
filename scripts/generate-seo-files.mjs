/**
 * Writes robots.txt and sitemap.xml into public/ before the build.
 *
 * Both files need absolute URLs, so they are generated from VITE_SITE_URL
 * instead of being committed with a hard-coded domain.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);

/**
 * Every indexable route.
 *
 * The company pages are listed by hand because this script is plain Node and
 * cannot import the TypeScript data. `src/data/data.test.ts` asserts this list
 * against the companies derived from `src/data/source/jobs.ts`, so adding an
 * employer to the CV fails a test instead of quietly shipping a short sitemap.
 */
export const ROUTES = [
  '/',
  '/skills',
  '/work/freelance',
  '/work/dropi',
  '/work/dreamcode-soft',
  '/work/casapp',
  '/work/infodec',
  '/work/independent',
  '/work/victorum-group',
  '/work/global-circuit',
  '/work/lead-is-consulting',
];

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

function priorityOf(route) {
  if (route === '/') {
    return '1.0';
  }

  return route.startsWith('/work/') ? '0.6' : '0.8';
}

function generate() {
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
    <priority>${priorityOf(route)}</priority>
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
}

/* Only when run as a script: the test imports ROUTES and must write nothing. */
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  generate();
}
