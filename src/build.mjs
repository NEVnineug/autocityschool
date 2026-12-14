// Збірка статичного сайту в dist/ : node src/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, esc } from './layout.mjs';
import { SITE, REDIRECTS } from './data.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(root, 'dist');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// 1. Статичні файли
fs.cpSync(path.join(here, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.cpSync(path.join(here, 'public'), out, { recursive: true });

// 2. Сторінки
const pageDir = path.join(here, 'pages');
const modules = fs.readdirSync(pageDir).filter((f) => f.endsWith('.mjs')).sort();
const pages = [];
for (const f of modules) {
  const mod = await import(path.join(pageDir, f));
  const result = mod.default();
  for (const p of Array.isArray(result) ? result : [result]) pages.push(p);
}

const write = (p, html) => {
  const file = p.endsWith('.html') ? path.join(out, p) : path.join(out, p, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

for (const p of pages) write(p.file || p.path, page(p));

// 3. Перенаправлення зі старих адрес
const redirectHtml = (to) => `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Сторінку перенесено</title><link rel="canonical" href="${SITE.url}${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>Сторінку перенесено: <a href="${to}">${esc(SITE.url + to)}</a></p><script>location.replace(${JSON.stringify(to)} + location.hash)</script></body></html>`;
for (const [from, to] of Object.entries(REDIRECTS)) {
  if (pages.some((p) => p.path === from + '/')) continue;
  write(from, redirectHtml(to));
}

// 4. sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex && !p.file);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : p.priority || '0.7'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Зібрано ${pages.length} сторінок, ${Object.keys(REDIRECTS).length} перенаправлень → dist/`);
