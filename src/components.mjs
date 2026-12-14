import { icon, learnerSign } from './icons.mjs';
import { esc, telHref, uah, leadForm } from './layout.mjs';
import { SITE, CITIES, BRANCHES, PRICE_GROUPS, EXAM_FEES, INCLUDED, STEPS, REVIEWS, FAQ, FLEET, cityOf, branchesOf, mapQuery } from './data.mjs';

export const reveal = (d = 0) => ` data-reveal${d ? ` style="--d:${d}s"` : ''}`;

export function sectionHead({ eyebrow, title, lead, split = '', center = false, id = '' }) {
  return `<div class="section-head${split ? ' section-head--split' : ''}"${center ? ' style="margin-inline:auto;text-align:center;justify-items:center"' : ''}${reveal()}>
    <div class="stack" style="--stack:1rem">
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
      <h2${id ? ` id="${id}"` : ''}>${title}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    ${split}
  </div>`;
}

export function stars(n = 5) {
  return `<div class="stars" aria-label="Оцінка ${n} з 5">${Array.from({ length: n }, () => icon('starFill')).join('')}</div>`;
}

export function googleMapsLink(b) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Автошкола Авто Сіті, ' + mapQuery(b));
}
export function googleMapsEmbed(b) {
  return 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(mapQuery(b));
}

/* Картка філії (компактна) */
export function branchCard(b, { headingLevel = 3, showCity = false } = {}) {
  const c = cityOf(b.city);
  const H = 'h' + headingLevel;
  return `<article class="branch-card">
    <div class="branch-card-top">
      <div>
        <${H}>${showCity ? esc(c.name) + ' · ' : ''}${esc(b.name)}</${H}>
        <p class="addr">${esc(b.address)}${b.landmark ? ' · ' + esc(b.landmark) : ''}</p>
      </div>
      <span class="badge" title="Рейтинг у Google-картах">${icon('starFill')} ${esc(b.google.rating)} · ${b.google.count}</span>
    </div>
    <dl>
      <div><dt>Механіка</dt><dd>${uah(b.price.totalManual)}</dd></div>
      <div><dt>Автомат</dt><dd>${uah(b.price.totalAuto)}</dd></div>
      <div><dt>Дод. година</dt><dd>${uah(b.price.extraHour)}</dd></div>
    </dl>
    <div class="phones">${b.phones.map((p) => `<a href="${telHref(p)}">${icon('phone')} ${esc(p)}</a>`).join('')}</div>
    <div class="actions">
      <a class="btn btn--sm" href="#zapys" data-lead="branch-card" data-branch="${b.key}" data-title="Запис у філію: ${esc(c.name)}, ${esc(b.short)}">Записатися сюди</a>
      <a class="btn btn--sm btn--ghost" href="${googleMapsLink(b)}" target="_blank" rel="noopener">${icon('route')} Маршрут</a>
      <a class="btn btn--sm btn--ghost" href="${c.path}#${b.key}">Деталі</a>
    </div>
  </article>`;
}

/* Інтерактивний вибір філії: маршрутна лінія з містами + панелі */
export function branchSelector() {
  const tabs = CITIES.map((c, i) => `<li><button class="route-btn" role="tab" id="rt-${c.key}" aria-controls="rp-${c.key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-key="${c.key}">
      <span class="stop" aria-hidden="true"></span>
      <span><span class="name">${esc(c.name)}</span><span class="meta">${branchesOf(c.key).length === 1 ? '1 філія' : branchesOf(c.key).length + ' філії'} · ${icon('starFill', 'i', ' style="width:14px;height:14px;display:inline;vertical-align:-2px;color:#E8A400"')} ${esc(c.google.rating)} (${c.google.count} оцінок)</span></span>
      <span class="from">від ${uah(c.priceFrom)}</span>
    </button></li>`).join('');
  const panels = CITIES.map((c, i) => `<div class="branch-panel" role="tabpanel" id="rp-${c.key}" aria-labelledby="rt-${c.key}"${i === 0 ? '' : ' hidden'}>
      ${branchesOf(c.key).map((b) => branchCard(b)).join('')}
      <a class="link-arrow" href="${c.path}">Усе про навчання в ${esc(c.loc)} ${icon('arrow')}</a>
    </div>`).join('');
  return `<div class="branches" data-tabs>
    <ul class="route" role="tablist" aria-label="Міста" aria-orientation="vertical"${reveal()}>${tabs}</ul>
    <div${reveal(0.1)}>${panels}</div>
  </div>`;
}

/* Цінові картки */
export function priceCards({ highlight = '' } = {}) {
  const card = (key, title, cities, dark) => {
    const p = PRICE_GROUPS[key];
    return `<article class="price-card ${dark ? 'price-card--dark on-dark' : 'price-card--light'}"${reveal(dark ? 0.08 : 0)}>
      <div class="cluster" style="justify-content:space-between">
        <span class="tag">${esc(title)}</span>
        <span class="badge ${dark ? 'badge--signal' : 'badge--brand'}">Категорія B</span>
      </div>
      <div>
        <div class="amount"><span class="pre">від</span>${p.totalManual.toLocaleString('uk-UA').replace(/ /g, ' ')}<small>грн</small></div>
        <p style="margin-top:.6rem;${dark ? 'color:var(--muted-dark)' : 'color:var(--muted)'}">${p.totalAuto !== p.totalManual ? `з механікою · ${uah(p.totalAuto)} з автоматом` : 'однакова ціна для механіки та автомата'}</p>
      </div>
      <ul class="price-lines">
        <li><span>Теоретичний курс<em>40 годин, у групі або онлайн</em></span><span>${uah(p.theory)}</span></li>
        <li><span>Практика · механіка<em>${p.manualHours} год по 60 хв</em></span><span>${uah(p.manual)}</span></li>
        <li><span>Практика · автомат<em>${p.autoHours} год по 60 хв</em></span><span>${uah(p.auto)}</span></li>
        <li><span>Додаткова година практики<em>за бажанням</em></span><span>${uah(p.extraHour)}</span></li>
      </ul>
      <div class="cluster">
        ${cities.map((k) => `<a class="btn ${dark ? '' : 'btn--dark'}" href="#zapys" data-lead="price-${k}" data-branch="${branchesOf(k)[0].key}" data-title="Запис на навчання: ${esc(cityOf(k).name)}">Записатися · ${esc(cityOf(k).name)}</a>`).join('')}
      </div>
    </article>`;
  };
  return `<div class="pricing">
    ${card('north', 'Бровари · Бориспіль', ['brovary', 'boryspil'], false)}
    ${card('south', 'Переяслав · Березань', ['pereiaslav', 'berezan'], true)}
  </div>`;
}

export function includedAndExtras() {
  return `<div class="grid grid-2 mt-4" style="align-items:start">
    <div class="card"${reveal()}>
      <h3 class="h4" style="margin-bottom:1rem">Вже включено у вартість</h3>
      <ul class="check-list">${INCLUDED.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
    </div>
    <div class="card card--flat"${reveal(0.08)}>
      <h3 class="h4" style="margin-bottom:1rem">Оплачується окремо</h3>
      <ul class="price-lines">${EXAM_FEES.map((f) => `<li><span>${esc(f.label)}</span><span>${esc(f.value)}</span></li>`).join('')}</ul>
      <p class="form-note mt-2">Оплата частинами: теорія — до початку теоретичного курсу, практика — окремо перед початком водіння.</p>
    </div>
  </div>`;
}

/* Етапи */
export function stepsSection({ title = 'Від заявки до посвідчення водія — 6 кроків', lead = 'Навчання складається з теоретичного та практичного курсу. Після них — іспити в автошколі та в сервісному центрі МВС.', cta = true } = {}) {
  return `<section class="section section--dark on-dark" aria-labelledby="steps-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Як це працює', title, lead, id: 'steps-h' })}
      <ol class="steps">${STEPS.map((s, i) => `<li class="step"${reveal(i * 0.06)}><div class="step-num">${i + 1}</div><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}</ol>
      ${cta ? `<div class="cluster mt-5"${reveal()}><a class="btn btn--lg" href="#zapys" data-lead="steps">Зробити перший крок ${icon('arrow')}</a><a class="btn btn--lg btn--outline-light" href="/navchannia/">Детальніше про навчання</a></div>` : ''}
    </div>
  </section>`;
}

/* Відгуки */
export function reviewCard(r) {
  const c = cityOf(r.city);
  const b = BRANCHES.find((x) => x.key === r.branch);
  return `<article class="review" data-review-city="${r.city}">
    ${stars(5)}
    <blockquote><p>«${esc(r.text)}»</p></blockquote>
    <footer><span class="avatar" aria-hidden="true">${icon('user')}</span><div><b>${esc(r.about)}</b><span>${esc(c.name)}${b ? ' · ' + esc(b.short) : ''}</span></div></footer>
  </article>`;
}

export function reviewsCarousel({ title = 'Нам дякують поіменно', lead = '' } = {}) {
  const nav = `<div class="reviews-nav"><button class="icon-btn" type="button" data-prev aria-label="Попередні відгуки">${icon('arrowLeft')}</button><button class="icon-btn" type="button" data-next aria-label="Наступні відгуки">${icon('arrow')}</button></div>`;
  return `<div data-carousel>
    ${sectionHead({ eyebrow: 'Відгуки', title, lead: lead || `${SITE.google.rating} ★ у Google-картах — ${SITE.google.count} оцінок по всіх філіях. Ось що пишуть про наших інструкторів і викладачів.`, split: nav })}
    <div class="reviews-track"${reveal()}>${REVIEWS.map(reviewCard).join('')}</div>
    <div class="cluster mt-3"><a class="link-arrow" href="/vidhuky/">Усі відгуки ${icon('arrow')}</a></div>
  </div>`;
}

/* FAQ */
export function faqList(items = FAQ) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) };
  return `<div class="faq">${items.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}<span class="plus" aria-hidden="true">${icon('plus')}</span></summary><div class="answer">${f.a}</div></details>`).join('')}</div>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

/* Фінальний CTA з формою (якір #zapys є на кожній сторінці) */
export function ctaBand({ title = 'Запишіться на навчання сьогодні', lead = 'Залиште контакти — адміністратор вашої філії зателефонує, розповість про найближчу групу, відповість на питання та допоможе з документами.', branch = '', phones = null, service = '' } = {}) {
  const list = phones || BRANCHES.filter((b, i, a) => a.findIndex((x) => x.city === b.city) === i);
  return `<section class="section" id="zapys" aria-labelledby="zapys-h">
    <div class="container">
      <div class="cta-band on-dark"${reveal()}>
        ${roadDeco('road-deco')}
        <div>
          <span class="eyebrow">Старт нових груп — щотижня</span>
          <h2 id="zapys-h" class="mt-2">${title}</h2>
          <p class="lead">${lead}</p>
          <div class="contacts-mini">${list.map((b) => `<a href="${telHref(b.phones[0])}"><span>${esc(cityOf(b.city).name)}${phones ? ' · ' + esc(b.short) : ''}</span>${esc(b.phones[0])}</a>`).join('')}</div>
          <div class="cluster mt-4"><a class="btn btn--outline-light btn--sm" href="${SITE.telegramBot}" target="_blank" rel="noopener">${icon('telegram')} Записатися через Telegram-бот</a></div>
        </div>
        <div class="form-card">
          <h3 class="h4" style="margin-bottom:1rem">Заявка на навчання</h3>
          ${service ? leadForm({ source: 'cta-band', branch, service, showTransmission: false, priceHint: false, submit: 'Записатися на урок' }) : leadForm({ source: 'cta-band', branch })}
        </div>
      </div>
    </div>
  </section>`;
}

/* Декоративна дорога (SVG) */
export function roadDeco(cls = '') {
  return `<svg class="${cls}" viewBox="0 0 600 400" fill="none" aria-hidden="true"><path d="M-20 380C120 360 180 250 300 220S520 160 620 20" stroke="currentColor" stroke-width="70" stroke-linecap="round"/><path d="M-20 380C120 360 180 250 300 220S520 160 620 20" stroke="#fff" stroke-width="4" stroke-dasharray="26 22" opacity=".9"/></svg>`;
}

/* Силует навчального авто */
export function carSvg(kpp = '') {
  return `<svg class="car-svg" viewBox="0 0 320 140" fill="none" aria-hidden="true">
    <ellipse cx="160" cy="128" rx="140" ry="7" fill="#111318" opacity=".08"/>
    <path d="M22 98c0-10 4-17 14-20l40-10 34-28c8-6 17-9 27-9h62c11 0 21 4 29 11l26 24 30 6c11 2 18 10 18 21v12c0 4-3 7-7 7H29c-4 0-7-3-7-7V98Z" fill="#fff" stroke="#111318" stroke-width="3"/>
    <path d="M116 46c6-5 13-7 21-7h22v31H92l24-24ZM171 39h27c8 0 15 3 21 8l22 23h-70V39Z" fill="#E7EBF0" stroke="#111318" stroke-width="2.5"/>
    <path d="M24 96h272" stroke="#E30613" stroke-width="6"/>
    <circle cx="82" cy="108" r="20" fill="#111318"/><circle cx="82" cy="108" r="8" fill="#DCD9D1"/>
    <circle cx="242" cy="108" r="20" fill="#111318"/><circle cx="242" cy="108" r="8" fill="#DCD9D1"/>
    <g transform="translate(140 6)"><path d="M20 2 38 34H2L20 2Z" fill="#fff" stroke="#E30613" stroke-width="4" stroke-linejoin="round"/><text x="20" y="29" text-anchor="middle" font-family="Onest, Arial" font-weight="800" font-size="16" fill="#111318">У</text></g>
  </svg>`;
}

export function fleetGrid(items = FLEET) {
  return `<div class="fleet">${items.map((c, i) => `<article class="car"${reveal((i % 3) * 0.06)}>
    <div class="car-visual">${carSvg(c.kpp)}</div>
    <div class="car-body">
      <div class="cluster" style="justify-content:space-between"><h3>${esc(c.model)}</h3><span class="badge ${c.kpp === 'Автомат' ? 'badge--dark' : ''}">${esc(c.kpp)}</span></div>
      <p class="text-muted" style="font-size:.9375rem">${icon('pin', 'i', ' style="width:16px;height:16px;display:inline;vertical-align:-3px"')} ${c.cities.map(esc).join(', ')}</p>
    </div>
  </article>`).join('')}</div>`;
}

export { learnerSign };

/* Заголовок внутрішньої сторінки */
export function pageHero({ crumbs, eyebrow = '', title, lead = '', aside = '', actions = '' }) {
  return `<section class="page-hero">
    <div class="container">
      ${crumbs}
      <div class="page-hero-grid mt-3">
        <div>
          ${eyebrow ? `<span class="eyebrow"${reveal()}>${esc(eyebrow)}</span>` : ''}
          <h1${reveal(0.04)}>${title}</h1>
          ${lead ? `<p class="lead"${reveal(0.08)}>${lead}</p>` : ''}
          ${actions ? `<div class="cluster mt-4"${reveal(0.12)}>${actions}</div>` : ''}
        </div>
        ${aside ? `<div${reveal(0.1)}>${aside}</div>` : ''}
      </div>
    </div>
  </section>`;
}

export function personCard(p) {
  const initials = p.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return `<div class="person"><span class="avatar" aria-hidden="true">${esc(initials)}</span><div><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`;
}
