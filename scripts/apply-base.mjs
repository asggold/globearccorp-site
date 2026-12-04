// Prefixes root-relative links in the built HTML with the base path.
// Only runs for the GitHub Pages preview (SITE_BASE set). On the live
// domain the site is served from the root, so nothing changes.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
if (!base) process.exit(0);

const walk = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
};

const fix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${base}/`) && url !== base ? `${base}${url}` : url);

let count = 0;
for (const file of await walk('dist')) {
  const html = await readFile(file, 'utf8');
  const next = html
    .replace(/\s(href|src|action|poster)="([^"]*)"/g, (_m, attr, url) => ` ${attr}="${fix(url)}"`)
    .replace(/\ssrcset="([^"]*)"/g, (_m, set) => ` srcset="${set.split(',').map((part) => part.trim().replace(/^(\S+)/, (u) => fix(u))).join(', ')}"`);
  if (next !== html) {
    await writeFile(file, next);
    count += 1;
  }
}
console.log(`apply-base: prefixed links with ${base} in ${count} files`);
