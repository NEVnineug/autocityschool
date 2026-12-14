import { icon, learnerSign } from './icons.mjs';
import { SITE, CITIES, BRANCHES, NAV, branchesOf, cityOf } from './data.mjs';

export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const telHref = (p) => 'tel:+38' + p.replace(/\D/g, '');
export const uah = (n) => n.toLocaleString('uk-UA').replace(/ /g, ' ') + ' грн';
export const url = (p) => p; // кореневі шляхи

export function logo() {
  return `<a class="logo" href="/" aria-label="${esc(SITE.name)} — на головну">
    <svg class="logo-mark" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#E30613"/><path d="M24 9.5 39 36H9L24 9.5Z" fill="#fff"/><text x="24" y="33" text-anchor="middle" font-family="Onest, Arial, sans-serif" font-weight="800" font-size="15" fill="#111318">У</text></svg>
    <span class="logo-text"><b>АВТО СІТІ</b><small>автошкола</small></span>
  </a>`;
}

function navLinks(current) {
  const cur = (href) => (current === href ? ' aria-current="page"' : '');
  const cityLinks = CITIES.map((c) => `<a href="${c.path}"${cur(c.path)}><b>${esc(c.name)}</b><span>${branchesOf(c.key).length > 1 ? branchesOf(c.key).length + ' філії' : '1 філія'} · від ${uah(c.priceFrom)}</span></a>`).join('');
  return `<ul>
    <li class="nav-item">
      <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">Філії ${icon('chevron')}</button>
      <div class="dropdown">${cityLinks}<div class="dropdown-foot"><a href="/filii/"${cur('/filii/')}><b>Усі філії на мапі →</b><span>Адреси, телефони, графік</span></a></div></div>
    </li>
    ${NAV.map((n) => `<li><a href="${n.href}"${cur(n.href)}>${esc(n.label)}</a></li>`).join('')}
  </ul>`;
}

export function header(current, ctx = {}) {
  const phone = ctx.phone || SITE.mainPhone;
  return `
<a class="skip-link" href="#main">Перейти до змісту</a>
<div class="topbar on-dark"><div class="container">
  <div class="cluster"><span class="badge badge--live"><span class="dot"></span>${esc(SITE.topbarNote)}</span></div>
  <div class="cluster">${CITIES.map((c) => `<a href="${c.path}">${esc(c.name)}</a>`).join('')}</div>
</div></div>
<header class="header">
  <div class="container">
    ${logo()}
    <nav class="nav" aria-label="Головне меню">${navLinks(current)}</nav>
    <div class="header-actions">
      <a class="header-phone" href="${telHref(phone.number)}"><b>${esc(phone.number)}</b><span>${esc(phone.label)}</span></a>
      <a class="btn btn--sm" href="#zapys" data-lead="header">Записатися</a>
      <button class="burger" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="Відкрити меню"><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu">
  <nav aria-label="Мобільне меню">
    <ul>${NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)} ${icon('arrow')}</a></li>`).join('')}</ul>
    <div class="m-group"><p>Філії</p>${BRANCHES.map((b) => `<a href="${cityOf(b.city).path}#${b.key}">${esc(cityOf(b.city).name)} — ${esc(b.short)}<span>${esc(b.address)}</span></a>`).join('')}</div>
  </nav>
  <div class="m-cta">
    <a class="btn btn--lg btn--block" href="#zapys" data-lead="mobile-menu">Записатися на навчання</a>
    <a class="btn btn--lg btn--block btn--outline" href="/kontakty/">${icon('phone')} Телефони філій</a>
  </div>
</div>`;
}

export function footer() {
  return `
<footer class="footer on-dark">
  <div class="container">
    <div class="footer-top">
      <div class="stack" style="--stack:1.25rem">
        ${logo()}
        <p class="text-muted" style="color:var(--muted-dark);max-width:34ch">${esc(SITE.footerAbout)}</p>
        <a class="btn btn--sm" href="#zapys" data-lead="footer">Записатися на навчання</a>
      </div>
      <div>
        <h3>Автошкола</h3>
        <ul>${[...NAV.slice(0, 3), { href: '/dodatkovi-uroky/', label: 'Додаткові уроки' }, { href: '/pidhotovka-do-ispytu/', label: 'Тести ПДР' }, { href: '/pytannia/', label: 'Питання і відповіді' }, { href: '/novyny/', label: 'Новини' }, ...NAV.slice(3)].map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h3>Філії</h3>
        <ul>${BRANCHES.slice(0, Math.ceil(BRANCHES.length / 2)).map(footBranch).join('')}</ul>
      </div>
      <div>
        <h3 class="h3-spacer" aria-hidden="true">&nbsp;</h3>
        <ul>${BRANCHES.slice(Math.ceil(BRANCHES.length / 2)).map(footBranch).join('')}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> ${esc(SITE.legalName)}. ${esc(SITE.licenseShort)}</span>
      <span><a href="/sitemap/">Карта сайту</a> · <a href="/polityka-konfidentsiinosti/">Політика конфіденційності</a></span>
    </div>
  </div>
</footer>`;
}
const footBranch = (b) => `<li class="footer-branch"><b>${esc(cityOf(b.city).name)} · ${esc(b.short)}</b><span>${esc(b.address)}</span><a href="${telHref(b.phones[0])}">${esc(b.phones[0])}</a></li>`;

export function actionBar(ctx = {}) {
  const phone = ctx.phone || SITE.mainPhone;
  return `<div class="action-bar" aria-label="Швидкі дії">
  <a class="btn btn--outline" href="${telHref(phone.number)}" aria-label="Подзвонити ${esc(phone.number)}">${icon('phone')}</a>
  <a class="btn" href="#zapys" data-lead="action-bar">Записатися на навчання</a>
</div>`;
}

export function branchOptions(selected = '') {
  return `<option value="">Оберіть філію</option>` + CITIES.map((c) => `<optgroup label="${esc(c.name)}">${branchesOf(c.key).map((b) => `<option value="${b.key}"${b.key === selected ? ' selected' : ''}>${esc(c.name)} — ${esc(b.short)}</option>`).join('')}</optgroup>`).join('');
}

let formSeq = 0;
export function leadForm({ id = '', source = 'form', branch = '', submit = 'Записатися на навчання', compact = false, priceHint = true, service = 'Навчання категорії B', showTransmission = true } = {}) {
  const n = ++formSeq;
  return `<form ${id ? `id="${id}" ` : ''}class="form-grid" data-lead-form action="#" method="post" novalidate>
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="service" value="${esc(service)}">
  <div class="sr-only" aria-hidden="true"><label>Сайт <input name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="field"><label for="f${n}-name">Ваше ім'я</label><input class="input" id="f${n}-name" name="name" autocomplete="given-name" placeholder="Наприклад, Олена" required><span class="field-error" aria-live="polite"></span></div>
  <div class="field"><label for="f${n}-phone">Телефон</label><input class="input" id="f${n}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 (__) ___-__-__" required><span class="field-error" aria-live="polite"></span></div>
  <div class="field"><label for="f${n}-branch">Філія</label><select class="select" id="f${n}-branch" name="branch" required>${branchOptions(branch)}</select><span class="field-error" aria-live="polite"></span></div>
  ${showTransmission ? `<fieldset class="segmented-wrap" style="border:0;padding:0;margin:0"><legend class="label" style="font-size:.875rem;font-weight:600;margin-bottom:.4rem">Коробка передач</legend>
    <div class="segmented"><input type="radio" id="f${n}-m" name="transmission" value="manual" checked><label for="f${n}-m">Механіка</label><input type="radio" id="f${n}-a" name="transmission" value="auto"><label for="f${n}-a">Автомат</label></div></fieldset>` : ''}
  ${priceHint && !compact ? `<div class="price-hint"><span>Вартість курсу «під ключ»</span><b class="is-empty" data-price-hint>оберіть філію</b></div>` : ''}
  <button class="btn btn--lg btn--block" type="submit">${esc(submit)} ${icon('arrow')}</button>
  <p class="form-error field-error" role="alert"></p>
  <p class="form-note">Передзвонимо, відповімо на питання і підберемо групу. Натискаючи кнопку, ви погоджуєтесь з <a href="/polityka-konfidentsiinosti/">політикою конфіденційності</a>.</p>
</form>`;
}

export function leadModal() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal-inner">
    <button class="modal-close" type="button" data-close aria-label="Закрити">${icon('close')}</button>
    <h2 id="lead-modal-title" data-modal-title>Запис на навчання</h2>
    <p class="sub">Залиште контакти — адміністратор філії зателефонує, розповість про найближчу групу та відповість на питання.</p>
    ${leadForm({ source: 'modal' })}
  </div>
</dialog>`;
}

export function breadcrumbs(items) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: SITE.url + (it.href || '') })),
  };
  return `<nav class="breadcrumbs" aria-label="Хлібні крихти"><ol>${items.map((it, i) => i === items.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${it.href}">${esc(it.label)}</a></li>`).join('')}</ol></nav>
<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

export function clientConfig() {
  const cities = Object.fromEntries(CITIES.map((c) => [c.key, { loc: c.loc, priceFrom: uah(c.priceFrom), priceNote: c.priceNote, firstBranch: branchesOf(c.key)[0].key }]));
  const branches = Object.fromEntries(BRANCHES.map((b) => [b.key, { title: `${cityOf(b.city).name} — ${b.short}`, short: b.short, phone: b.phones[0], tel: '+38' + b.phones[0].replace(/\D/g, ''), totalManual: b.price.totalManual ? uah(b.price.totalManual) : 'уточнюйте', totalAuto: b.price.totalAuto ? uah(b.price.totalAuto) : (b.price.totalManual ? uah(b.price.totalManual) : 'уточнюйте') }]));
  return `window.ACS=Object.assign(${JSON.stringify({ cities, branches })},window.ACS||{});`;
}

export function page({ path, title, description, body, current = path, ctx = {}, schema = [], ogType = 'website', noindex = false }) {
  const canonical = SITE.url + path;
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#111318">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/onest-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/unbounded-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${SITE.version}">
${ld}
</head>
<body>
${header(current, ctx)}
<main id="main">
${body}
</main>
${footer()}
${actionBar(ctx)}
${leadModal()}
<script>${clientConfig()}</script>
<script src="/assets/js/config.js?v=${SITE.version}"></script>
<script src="/assets/js/main.js?v=${SITE.version}" defer></script>
</body>
</html>`;
}

export { icon, learnerSign };
