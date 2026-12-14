// Автоматична перевірка зібраного сайту: npm run build && npm run check
// Потрібен Playwright (require('playwright')) і сервер dist/ (запускається автоматично).
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4199;
const BASE = `http://localhost:${PORT}`;
const server = spawn(process.execPath, [path.join(root, 'src/serve.mjs')], { env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 600));

const problems = [];
const fail = (msg) => { problems.push(msg); console.log('  ✗ ' + msg); };
const ok = (msg) => console.log('  ✓ ' + msg);

const sitemap = fs.readFileSync(path.join(root, 'dist/sitemap.xml'), 'utf8');
const pages = [...sitemap.matchAll(/<loc>https:\/\/autocityschool\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`Сторінок у sitemap: ${pages.length}`);

const browser = await chromium.launch();
try {
  /* 1. Кожна сторінка: SEO-база, консоль, посилання, переповнення */
  const linkSet = new Set();
  for (const vp of [{ w: 1440, h: 900 }, { w: 820, h: 1180 }, { w: 390, h: 844 }]) {
    console.log(`\nВ’юпорт ${vp.w}×${vp.h}`);
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
    for (const p of pages) {
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', (e) => errors.push(e.message));
      const res = await page.goto(BASE + p, { waitUntil: 'load' });
      if (res.status() !== 200) fail(`${p}: HTTP ${res.status()}`);
      if (errors.length) fail(`${p}: помилки консолі: ${errors.join(' | ')}`);
      const info = await page.evaluate(() => ({
        title: document.title, desc: document.querySelector('meta[name=description]')?.content || '',
        h1: document.querySelectorAll('h1').length, canonical: !!document.querySelector('link[rel=canonical]'),
        noAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
        unlabeled: [...document.querySelectorAll('input:not([type=hidden]):not([tabindex="-1"]), select')].filter((i) => !(i.labels && i.labels.length) && !i.getAttribute('aria-label')).length,
        emptyBtn: [...document.querySelectorAll('button, a.btn')].filter((b) => !b.textContent.trim() && !b.getAttribute('aria-label')).length,
        ids: (() => { const seen = {}; const d = []; document.querySelectorAll('[id]').forEach((e) => { if (seen[e.id]) d.push(e.id); seen[e.id] = 1; }); return d; })(),
      }));
      if (vp.w === 1440) {
        if (!info.title || info.title.length > 95) fail(`${p}: title "${info.title}" (${info.title.length})`);
        if (info.desc.length < 70 || info.desc.length > 200) fail(`${p}: description length ${info.desc.length}`);
        if (info.h1 !== 1) fail(`${p}: h1 count ${info.h1}`);
        if (!info.canonical) fail(`${p}: no canonical`);
        if (info.noAlt) fail(`${p}: ${info.noAlt} img without alt`);
        if (info.unlabeled) fail(`${p}: ${info.unlabeled} unlabeled fields`);
        if (info.emptyBtn) fail(`${p}: ${info.emptyBtn} buttons without accessible name`);
        if (info.ids.length) fail(`${p}: duplicate ids ${info.ids.join(',')}`);
        info.links.forEach((l) => linkSet.add(JSON.stringify([p, l])));
      }
      if (info.overflow > 1) fail(`${p} @${vp.w}: горизонтальне переповнення ${info.overflow}px`);
      await page.close();
    }
    await ctx.close();
    ok(`перевірено ${pages.length} сторінок`);
  }

  /* 2. Внутрішні посилання та якорі */
  console.log('\nПосилання');
  const ctx = await browser.newContext();
  const req = ctx.request;
  const checked = new Map();
  let n = 0;
  for (const item of linkSet) {
    const [from, href] = JSON.parse(item);
    if (/^(https?:|tel:|mailto:)/.test(href)) {
      if (href.startsWith('tel:') && !/^tel:\+380\d{9}$/.test(href)) fail(`${from}: некоректний tel ${href}`);
      continue;
    }
    const u = new URL(href, BASE + from);
    const key = u.pathname;
    if (!checked.has(key)) { const r = await req.get(BASE + key); checked.set(key, { status: r.status(), body: await r.text() }); }
    const r = checked.get(key);
    if (r.status !== 200) fail(`${from} → ${href}: HTTP ${r.status}`);
    if (u.hash && u.hash !== '#' && !r.body.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) fail(`${from} → ${href}: якір не знайдено`);
    n++;
  }
  ok(`${n} внутрішніх посилань, ${checked.size} унікальних адрес`);

  /* 3. Перенаправлення зі старих URL */
  const page = await ctx.newPage();
  await page.goto(BASE + '/avtoshkola-brovary');
  await page.waitForURL('**/brovary/');
  ok('редирект /avtoshkola-brovary → /brovary/');

  /* 4. Інтерактив: головна */
  console.log('\nІнтерактив');
  await page.goto(BASE + '/');
  await page.click('[data-hero-cities] button[data-city="berezan"]');
  const swap = await page.textContent('.city-swap');
  const price = await page.textContent('[data-hero-price]');
  const sel = await page.$eval('#hero-form select[name=branch]', (s) => s.value);
  swap === 'Березані' && price.includes('35') && sel === 'berezan' ? ok('перемикач міста в hero') : fail(`hero: ${swap} ${price} ${sel}`);

  // Валідація
  await page.click('#hero-form button[type=submit]');
  const errs = await page.$$eval('#hero-form .field.is-invalid', (e) => e.length);
  errs === 2 ? ok('валідація порожньої форми (2 помилки)') : fail(`валідація: ${errs} помилок`);
  await page.fill('#hero-form input[name=name]', 'Олена');
  await page.fill('#hero-form input[name=phone]', '0671234567');
  const ph = await page.inputValue('#hero-form input[name=phone]');
  ph === '+380 (67) 123-45-67' ? ok('маска телефону') : fail('маска телефону: ' + ph);
  await page.click('#hero-form label[for$="-a"]');
  const hint = await page.textContent('#hero-form [data-price-hint]').catch(() => null);
  await page.click('#hero-form button[type=submit]');
  await page.waitForSelector('#hero-form + .form-success', { timeout: 3000 });
  ok('успішне надсилання → підтвердження');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('acs_leads') || '[]'));
  stored.length === 1 && stored[0].branch === 'berezan' && stored[0].transmission === 'auto' ? ok('дані заявки коректні') : fail('дані заявки: ' + JSON.stringify(stored));

  // Таби філій
  await page.click('#rt-pereiaslav');
  (await page.isVisible('#rp-pereiaslav')) && !(await page.isVisible('#rp-brovary')) ? ok('таби філій') : fail('таби філій');
  await page.keyboard.press('ArrowDown');
  (await page.isVisible('#rp-berezan')) ? ok('таби: клавіатура') : fail('таби: клавіатура');

  // Модальне вікно з кнопки філії
  await page.click('#rp-berezan a[data-lead]');
  await page.waitForSelector('#lead-modal[open]');
  const mSel = await page.$eval('#lead-modal select[name=branch]', (s) => s.value);
  mSel === 'berezan' ? ok('модальне вікно + передвибір філії') : fail('модалка філія: ' + mSel);
  await page.keyboard.press('Escape');
  (await page.$('#lead-modal[open]')) ? fail('модалка не закривається Esc') : ok('модалка закривається Esc');

  // FAQ
  const faqOpen = await page.$eval('.faq details:nth-child(2)', (d) => { d.querySelector('summary').click(); return d.open; });
  faqOpen ? ok('FAQ акордеон') : fail('FAQ');

  /* 5. Мобільне меню та панель дій */
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mp = await m.newPage();
  await mp.goto(BASE + '/');
  await mp.click('.burger');
  await mp.waitForSelector('#mobile-menu a[href$="vartist/"]', { state: 'visible', timeout: 2000 }).then(() => ok('мобільне меню відкривається'), () => fail('мобільне меню'));
  await mp.click('#mobile-menu a[href$="vartist/"]');
  await mp.waitForURL('**/vartist/');
  ok('перехід з мобільного меню');
  await mp.evaluate(() => window.scrollTo(0, 1200));
  await mp.waitForTimeout(500);
  (await mp.$eval('.action-bar', (e) => e.classList.contains('is-visible'))) ? ok('липка панель дій на мобільному') : fail('панель дій');
  await mp.click('.action-bar a[data-lead]');
  await mp.waitForSelector('#lead-modal[open]');
  ok('модалка з мобільної панелі');

  /* 6. Фільтр відгуків */
  await page.goto(BASE + '/vidhuky/');
  await page.click('[data-filter="pereiaslav"]');
  const vis = await page.$$eval('[data-review-city]', (r) => r.filter((x) => !x.hidden).map((x) => x.dataset.reviewCity));
  vis.length && vis.every((c) => c === 'pereiaslav') ? ok('фільтр відгуків') : fail('фільтр відгуків ' + vis);

  /* 7. Додаткові уроки: форма без коробки передач */
  await page.goto(BASE + '/dodatkovi-uroky/');
  await page.click('.page-hero a[data-lead]');
  (await page.isVisible('#lead-modal .segmented-wrap')) ? fail('коробка передач у формі доп. уроків') : ok('форма доп. уроків без зайвих полів');

  await m.close();
  await ctx.close();
} finally {
  await browser.close();
  server.kill();
}
console.log(problems.length ? `\n${problems.length} проблем(и)` : '\nУсе гаразд ✓');
process.exit(problems.length ? 1 : 0);
