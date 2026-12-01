/**
 * Copies dist/index.html to dist/404.html.
 *
 * GitHub Pages serves static files with no rewrite rules, so a hard refresh on
 * /skills would 404. Pages serves 404.html for unknown paths, and because that
 * file is the app itself, the router then resolves the route client-side.
 */
import { copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../dist/index.html', import.meta.url));
const target = fileURLToPath(new URL('../dist/404.html', import.meta.url));

if (!existsSync(source)) {
  console.error('dist/index.html not found. Run the build first.');
  process.exit(1);
}

copyFileSync(source, target);
console.log('SPA fallback written to dist/404.html');
