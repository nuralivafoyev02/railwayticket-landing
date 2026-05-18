import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const path of ['index.html', 'style.css', 'script.js', 'robots.txt', 'sitemap.xml', 'public']) {
  cpSync(join(root, path), join(dist, path), { recursive: true });
}
