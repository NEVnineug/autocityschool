import { icon, esc, uah, telHref, breadcrumbs } from '../layout.mjs';
import { SITE, CITIES, BRANCHES, TEAM, REVIEWS, FLEET, FAQ, faqBy, GROUP_FORMATS, branchesOf, cityOf } from '../data.mjs';
import { reveal, sectionHead, pageHero, googleMapsLink, googleMapsEmbed, reviewCard, fleetGrid, faqList, ctaBand, stepsSection, personCard, includedAndExtras } from '../components.mjs';

function branchDetail(b, idx) {
  const c = cityOf(b.city);
  const p = b.price;
  return `<article class="branch-detail" id="${b.key}" aria-labelledby="${b.key}-h">
    <div class="stack" style="--stack:1.5rem">
      <div${reveal()}>
        <span class="eyebrow">${esc(c.name)} · ${esc(b.short)}</span>
        <h2 id="${b.key}-h" class="h2 mt-2" style="font-size:var(--step-3)">${esc(b.name)}</h2>
        <p class="lead mt-2">${esc(b.address)}${b.landmark ? ' — ' + esc(b.landmark.toLowerCase()) : ''}</p>
      </div>
      <div class="facts"${reveal()}>
        <div><dt>Механіка «під ключ»</dt><dd>${uah(p.totalManual)}</dd></div>
        <div><dt>Автомат «під ключ»</dt><dd>${uah(p.totalAuto)}</dd></div>
        <div><dt>Теорія</dt><dd>${uah(p.theory)} · 40 год</dd></div>
        <div><dt>Практика</dt><dd>${p.manualHours} год (мех.) · ${p.autoHours} год (авт.)</dd></div>
      </div>
      <div class="map-frame"${reveal()}>
        <div class="map-placeholder">
          ${icon('map', 'i', ' style="width:36px;height:36px;color:var(--brand)"')}
          <p style="font-weight:650">${esc(b.address)}, ${esc(c.name)}</p>
          <div class="cluster" style="justify-content:center">
            <button class="btn btn--sm btn--dark" type="button" data-map="${googleMapsEmbed(b)}" data-title="Карта: ${esc(b.address)}">Показати карту</button>
            <a class="btn btn--sm btn--ghost" href="${googleMapsLink(b)}" target="_blank" rel="noopener">${icon('route')} Прокласти маршрут</a>
          </div>
        </div>
      </div>
    </div>
    <aside class="sticky-aside"${reveal(0.06)}>
      <div class="card">
        <ul class="info-list">
          <li><span class="ic">${icon('pin')}</span><div><b>Адреса</b><span>${esc(b.address)}${b.postal ? ', ' + b.postal : ''}</span>${b.landmark ? `<div class="text-muted" style="font-size:.875rem">${esc(b.landmark)}</div>` : ''}</div></li>
          <li><span class="ic">${icon('phone')}</span><div><b>Телефони</b>${b.phones.map((ph) => `<a href="${telHref(ph)}" style="display:block">${esc(ph)}</a>`).join('')}</div></li>
          <li><span class="ic">${icon('starFill')}</span><div><b>Google-карти</b><span>${esc(b.google.rating)} ★ · ${b.google.count} оцінок</span></div></li>
          ${b.schedule ? `<li><span class="ic">${icon('clock')}</span><div><b>Розклад теорії</b>${b.schedule.map(([t, v]) => `<span style="display:block">${esc(t)}: <span style="font-weight:500">${esc(v)}</span></span>`).join('')}</div></li>` : ''}
          <li><span class="ic">${icon('calendar')}</span><div><b>Набір</b><span>Нові групи щотижня — дату найближчої уточнить адміністратор</span></div></li>
        </ul>
        <div class="stack mt-3" style="--stack:.6rem">
          <a class="btn btn--block" href="#zapys" data-lead="branch-${b.key}" data-branch="${b.key}" data-title="Запис у філію: ${esc(c.name)}, ${esc(b.short)}">Записатися в цю філію</a>
          <a class="btn btn--block btn--outline" href="${telHref(b.phones[0])}">${icon('phone')} ${esc(b.phones[0])}</a>
        </div>
      </div>
    </aside>
  </article>`;
}

function cityPage(c) {
  const list = branchesOf(c.key);
  const team = TEAM[c.key] || [];
  const reviews = REVIEWS.filter((r) => r.city === c.key);
  const fleet = FLEET.filter((f) => f.cities.includes(c.name));
  const p = list[0].price;
  const crumbs = breadcrumbs([{ label: 'Головна', href: '/' }, { label: 'Філії', href: '/filii/' }, { label: c.name, href: c.path }]);

  const aside = `<div class="card" style="padding:0;overflow:hidden">
      <div style="padding:1.4rem 1.5rem;border-bottom:1px solid var(--line)">
        <span class="eyebrow">Курс категорії B</span>
        <div style="display:flex;align-items:baseline;gap:.5rem;margin-top:.6rem"><span class="text-muted">від</span><span style="font-family:var(--font-display);font-size:var(--step-4);font-weight:700;letter-spacing:-.045em;line-height:1">${p.totalManual.toLocaleString('uk-UA').replace(/ /g, ' ')}</span><span style="font-weight:600">грн</span></div>
        <p class="text-muted" style="font-size:.9375rem;margin-top:.4rem">теорія + практика «під ключ»${p.totalAuto !== p.totalManual ? ` · з автоматом ${uah(p.totalAuto)}` : ''}</p>
      </div>
      <div style="padding:1.25rem 1.5rem;display:grid;gap:.6rem">
        ${list.map((b) => `<a class="link-arrow" href="#${b.key}" style="justify-content:space-between">${esc(b.short === 'Київський Шлях' || b.short === 'Дородніцина' ? b.address.split(',').slice(0, 2).join(',') : b.short + ' — ' + b.address.split(',').slice(0, 2).join(','))} ${icon('arrow')}</a>`).join('')}
      </div>
    </div>`;

  const hero = pageHero({
    crumbs,
    eyebrow: `Автошкола в ${c.loc}`,
    title: `Права категорії B у&nbsp;${esc(c.loc)}`,
    lead: `${esc(c.intro)} Досвідчені інструктори, зручний графік, теорія та практика «під ключ».`,
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="city-hero" data-branch="${list[0].key}" data-title="Запис на навчання: ${esc(c.name)}">Записатися на навчання ${icon('arrow')}</a><a class="btn btn--lg btn--outline" href="${telHref(list[0].phones[0])}">${icon('phone')} ${esc(list[0].phones[0])}</a>`,
    aside,
  });

  const formats = `<section class="section section--white section--tight" aria-labelledby="fmt-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Розклад', title: 'Оберіть зручний формат теорії', id: 'fmt-h', lead: 'Практичні заняття — за графіком, який ви погоджуєте з інструктором: самі обираєте авто, дату й час.' })}
      <div class="grid grid-4">${GROUP_FORMATS.map((g, i) => `<div class="card card--flat"${reveal(i * 0.05)}><h3 class="h4">${esc(g.title)}</h3><p class="text-muted mt-1">${esc(g.text)}</p></div>`).join('')}</div>
    </div>
  </section>`;

  const branchesSec = `<section class="section" aria-label="Філії в місті ${esc(c.name)}">
    <div class="container">${list.map(branchDetail).join('')}</div>
  </section>`;

  const prices = `<section class="section section--white" aria-labelledby="price-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Вартість', title: `Ціни на навчання в ${esc(c.loc)}`, id: 'price-h' })}
      <div class="table-scroll card" style="padding:0 clamp(.75rem,.5rem + 1vw,1.5rem)"${reveal()}>
        <table class="price-table">
          <caption class="sr-only">Вартість навчання на категорію B, ${esc(c.name)}</caption>
          <thead><tr><th scope="col">Послуга</th><th scope="col" class="num">Механіка</th><th scope="col" class="num">Автомат</th></tr></thead>
          <tbody>
            <tr><td>Теоретичний курс (40 год)</td><td class="num">${uah(p.theory)}</td><td class="num">${uah(p.theory)}</td></tr>
            <tr><td>Практика з інструктором</td><td class="num">${uah(p.manual)}<br><span class="text-muted" style="font-size:.8125rem">${p.manualHours} год</span></td><td class="num">${uah(p.auto)}<br><span class="text-muted" style="font-size:.8125rem">${p.autoHours} год</span></td></tr>
            <tr class="total"><td>Разом «під ключ»</td><td class="num">${uah(p.totalManual)}</td><td class="num">${uah(p.totalAuto)}</td></tr>
          </tbody>
        </table>
      </div>
      ${includedAndExtras()}
      <p class="form-note mt-3">Додаткова година практики — ${uah(p.extraHour)}. Одне практичне заняття триває 60 хвилин. Актуальну вартість підтвердить адміністратор філії.</p>
    </div>
  </section>`;

  const teamSec = team.length ? `<section class="section" aria-labelledby="team-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Команда', title: `Ваші інструктори та викладачі в ${esc(c.loc)}`, id: 'team-h' })}
      <div class="team"${reveal()}>${team.map(personCard).join('')}</div>
    </div>
  </section>` : '';

  const fleetSec = fleet.length ? `<section class="section section--white" aria-labelledby="fl-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Автопарк', title: `Навчальні авто в ${esc(c.loc)}`, id: 'fl-h', split: `<a class="btn btn--outline" href="/avtopark/">Увесь автопарк ${icon('arrow')}</a>` })}
      ${fleetGrid(fleet)}
    </div>
  </section>` : '';

  const reviewsSec = reviews.length ? `<section class="section" aria-labelledby="rv-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Відгуки', title: `Що кажуть випускники в ${esc(c.loc)}`, lead: `${esc(c.google.rating)} ★ у Google-картах — ${c.google.count} оцінок.`, id: 'rv-h' })}
      <div class="reviews-grid"${reveal()}>${reviews.map(reviewCard).join('')}</div>
      <a class="link-arrow mt-2" href="/vidhuky/">Усі відгуки ${icon('arrow')}</a>
    </div>
  </section>` : '';

  const faqSec = `<section class="section section--white" aria-labelledby="cfaq-h">
    <div class="container" style="max-width:900px">
      ${sectionHead({ eyebrow: 'Питання', title: 'Часті питання', id: 'cfaq-h' })}
      ${faqList(faqBy('cost', 'hours', 'theory', 'payment', 'docs', 'age'))}
    </div>
  </section>`;

  const others = CITIES.filter((x) => x.key !== c.key);
  const otherSec = `<section class="section section--tight" aria-label="Інші міста"><div class="container">
    <p class="eyebrow">Інші міста</p>
    <div class="grid grid-3 mt-3">${others.map((o) => `<a class="card card-link" href="${o.path}"><h3 class="h4">${esc(o.name)}</h3><p class="text-muted mt-1">${branchesOf(o.key).length === 1 ? '1 філія' : branchesOf(o.key).length + ' філії'} · від ${uah(o.priceFrom)}</p></a>`).join('')}</div>
  </div></section>`;

  const schema = list.map((b) => ({
    '@context': 'https://schema.org', '@type': 'DrivingSchool', name: `${SITE.name} — ${c.name}, ${b.short}`, url: SITE.url + c.path + '#' + b.key,
    telephone: b.phones.map((ph) => '+38' + ph.replace(/\D/g, '')),
    address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: c.name, postalCode: b.postal || undefined, addressRegion: 'Київська область', addressCountry: 'UA' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: b.google.rating.replace(',', '.'), reviewCount: b.google.count },
    priceRange: `${uah(b.price.totalManual)}–${uah(b.price.totalAuto)}`,
  }));

  return {
    path: c.path,
    title: `Автошкола ${c.name} — права категорії B від ${uah(c.priceFrom)} | «Авто Сіті»`,
    description: `Автошкола «Авто Сіті» в ${c.loc}: ${list.length === 1 ? 'філія' : list.length + ' філії'}, теорія + практика «під ключ» від ${uah(c.priceFrom)}, механіка або автомат, старт груп щотижня. Адреси, телефони, ціни.`,
    current: c.path,
    ctx: { phone: { number: list[0].phones[0], label: `${c.name} · ${list[0].short}` } },
    body: hero + branchesSec + formats + prices + stepsSection({ cta: false }) + teamSec + fleetSec + reviewsSec + faqSec + ctaBand({ title: `Запишіться на навчання в ${esc(c.loc)}`, branch: list[0].key, phones: list }) + otherSec,
    schema,
  };
}

export default function cities() {
  return CITIES.map(cityPage);
}
