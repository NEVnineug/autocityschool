import { icon, esc, uah, leadForm } from '../layout.mjs';
import { SITE, CITIES, BRANCHES, ADVANTAGES, FAQ, faqBy, FLEET, GROUP_FORMATS, PRICE_GROUPS, branchesOf } from '../data.mjs';
import { reveal, sectionHead, branchSelector, priceCards, includedAndExtras, stepsSection, reviewsCarousel, faqList, ctaBand, fleetGrid, learnerSign, roadDeco } from '../components.mjs';

export default function home() {
  const first = CITIES[0];
  const hero = `
<section class="hero" aria-labelledby="hero-h">
  <svg class="hero-road" viewBox="0 0 1400 700" preserveAspectRatio="none" style="left:0;top:0;width:100%;height:100%" aria-hidden="true">
    <path d="M-50 690C320 680 520 600 760 560S1220 420 1450 140" stroke="#111318" stroke-opacity=".045" stroke-width="150" fill="none" stroke-linecap="round"/>
    <path class="road-anim" d="M-50 690C320 680 520 600 760 560S1220 420 1450 140" stroke="#111318" stroke-opacity=".18" stroke-width="3" fill="none"/>
  </svg>
  <div class="container hero-grid">
    <div>
      <div class="cluster"${reveal()}>
        ${learnerSign('learner')}
        <span class="eyebrow eyebrow--plain" style="margin:0">Ліцензована автошкола · 6 філій на Київщині</span>
      </div>
      <h1 id="hero-h"${reveal(0.05)}>Права категорії B у&nbsp;<span class="city-swap" aria-live="polite">${esc(first.loc)}</span></h1>
      <p class="lead"${reveal(0.1)}>Теорія в невеликих групах, досвідчені інструктори та практика на механіці або автоматі — навчання «під ключ» від заявки до посвідчення водія.</p>
      <div class="hero-cities" data-hero-cities role="group" aria-label="Оберіть місто"${reveal(0.15)}>
        ${CITIES.map((c, i) => `<button class="tab" type="button" data-city="${c.key}" aria-pressed="${i === 0}">${esc(c.name)} <span class="count">${branchesOf(c.key).length}</span></button>`).join('')}
      </div>
      <div class="hero-mobile-cta">
        <a class="btn btn--lg" href="#hero-form" data-scroll-form>Записатися ${icon('arrow')}</a>
        <a class="btn btn--lg btn--outline" href="#tsiny">Ціни</a>
      </div>
      <ul class="hero-points"${reveal(0.2)}>
        <li>${icon('calendar')}<span>Старт нових груп щотижня</span></li>
        <li>${icon('layers')}<span>Денні, вечірні, вихідні та онлайн-групи</span></li>
        <li>${icon('wallet')}<span>Пальне й література — вже у вартості</span></li>
        <li>${icon('starFill')}<span>${SITE.google.rating} ★ у Google — ${SITE.google.count} оцінки</span></li>
      </ul>
    </div>
    <aside class="lead-card"${reveal(0.12)} aria-labelledby="hero-form-h">
      <div class="lead-card-head">
        <div>
          <h2 id="hero-form-h">Запишіться на курс</h2>
          <p class="sub">Підберемо групу та зручний графік</p>
        </div>
        <span class="badge badge--live"><span class="dot"></span>Набір відкрито</span>
      </div>
      <div class="price-hint" style="margin-bottom:1rem"><span>Вартість у вашому місті<br><span data-hero-price-note>${esc(first.priceNote)}</span></span><b data-hero-price>${uah(first.priceFrom)}</b></div>
      ${leadForm({ id: 'hero-form', source: 'hero', branch: branchesOf(first.key)[0].key, compact: true })}
    </aside>
  </div>
</section>`;

  const trust = `
<section class="trust-strip" aria-label="Коротко про автошколу">
  <div class="container">
    <div class="trust-item"${reveal()}><span class="num">6</span><p>філій у Броварах, Борисполі, Переяславі та Березані</p></div>
    <div class="trust-item"${reveal(0.05)}><span class="num">${SITE.google.rating}</span><p>середній рейтинг у Google-картах, ${SITE.google.count} оцінки</p></div>
    <div class="trust-item"${reveal(0.1)}><span class="num">40</span><p>годин практики з інструктором на механіці</p></div>
    <div class="trust-item"${reveal(0.15)}><span class="num">4</span><p>формати груп: денна, вечірня, вихідна, онлайн</p></div>
  </div>
</section>`;

  const branches = `
<section class="section" id="filii" aria-labelledby="filii-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Філії', title: 'Оберіть філію поруч з домом', lead: 'Шість філій у чотирьох містах Київщини. Адреси, телефони і ціни — щоб ви одразу знали, куди їхати і скільки це коштує.', id: 'filii-h' })}
    ${branchSelector()}
  </div>
</section>`;

  const pricing = `
<section class="section section--white" id="tsiny" aria-labelledby="tsiny-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Вартість', title: 'Чесна ціна «під ключ» — без прихованих доплат', lead: 'Теорія, практика, навчальна література, пальне та обслуговування авто вже включені. Окремо — лише державні збори та медична довідка.', id: 'tsiny-h' })}
    ${priceCards()}
    ${includedAndExtras()}
    <div class="callout mt-3"${reveal()}>${icon('shield')}<p><b>Знижка 1 000 грн на теоретичний курс</b> для військовослужбовців та членів їхніх сімей. Уточніть умови у своїй філії.</p></div>
  </div>
</section>`;

  const adv = ADVANTAGES;
  const features = `
<section class="section" aria-labelledby="why-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Чому «Авто Сіті»', title: 'Вчимо так, щоб за кермом було спокійно', id: 'why-h' })}
    <div class="features">
      <article class="feature feature--a"${reveal()}>
        <div class="icon">${icon(adv[0].icon)}</div>
        <div><h3>${esc(adv[0].title)}</h3><p>${esc(adv[0].text)}</p></div>
      </article>
      <article class="feature feature--b"${reveal(0.06)}>
        <div class="icon">${icon(adv[3].icon)}</div>
        <div><h3>${esc(adv[3].title)}</h3><p>${esc(adv[3].text)}</p></div>
      </article>
      <article class="feature feature--d on-dark"${reveal()}>
        <div class="icon">${icon(adv[1].icon)}</div>
        <div><h3>${esc(adv[1].title)}</h3><p>${esc(adv[1].text)}</p></div>
      </article>
      <article class="feature feature--c"${reveal(0.06)}>
        <div class="icon">${icon(adv[2].icon)}</div>
        <div><h3>${esc(adv[2].title)}</h3><p>${esc(adv[2].text)}</p></div>
      </article>
      <article class="feature feature--c"${reveal(0.12)}>
        <div class="icon">${icon(adv[4].icon)}</div>
        <div><h3>${esc(adv[4].title)}</h3><p>${esc(adv[4].text)}</p></div>
      </article>
      <article class="feature feature--e"${reveal()}>
        <div class="grid grid-4" style="gap:1.5rem">
          ${GROUP_FORMATS.map((g) => `<div><h3 class="h4">${esc(g.title)}</h3><p>${esc(g.text)}</p></div>`).join('')}
        </div>
      </article>
    </div>
  </div>
</section>`;

  const fleetPreview = FLEET.filter((c) => ['Skoda Octavia', 'Kia Rio', 'Toyota Auris'].includes(c.model));
  const fleet = `
<section class="section section--white" aria-labelledby="fleet-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Автопарк', title: 'Механіка чи автомат — обирайте самі', lead: 'Усі навчальні автомобілі мають розпізнавальний знак «Навчальний транспортний засіб». Skoda, Kia, Toyota, Hyundai та інші — у кожній філії.', split: `<a class="btn btn--outline" href="/avtopark/">Увесь автопарк ${icon('arrow')}</a>`, id: 'fleet-h' })}
    ${fleetGrid(fleetPreview)}
  </div>
</section>`;

  const reviews = `
<section class="section" aria-label="Відгуки">
  <div class="container">${reviewsCarousel()}</div>
</section>`;

  const offers = `
<section class="section section--tight" aria-labelledby="more-h">
  <div class="container">
    <h2 id="more-h" class="sr-only">Додаткові послуги</h2>
    <div class="grid grid-3">
      <a class="card card-link" href="/dodatkovi-uroky/"${reveal()}>
        <span class="badge badge--brand">Для тих, хто вже має права</span>
        <h3 class="mt-3">Додаткові уроки водіння</h3>
        <p class="text-muted mt-1">Відновіть навички або підготуйтесь до складних маршрутів з інструктором. Від ${uah(PRICE_GROUPS.south.extraHour)} за годину.</p>
        <span class="link-arrow mt-3">Детальніше ${icon('arrow')}</span>
      </a>
      <a class="card card-link" href="/pidhotovka-do-ispytu/"${reveal(0.06)}>
        <span class="badge">Підготовка</span>
        <h3 class="mt-3">Тести ПДР та іспит у ТСЦ</h3>
        <p class="text-muted mt-1">Корисні посилання на офіційні тести та сервісний центр МВС — готуйтесь до теорії з телефона.</p>
        <span class="link-arrow mt-3">Перейти ${icon('arrow')}</span>
      </a>
      <a class="card card-link card--dark on-dark" href="${SITE.telegramBot}" target="_blank" rel="noopener"${reveal(0.12)}>
        <span class="badge badge--signal">${icon('telegram')} Telegram-бот</span>
        <h3 class="mt-3">Запис і відповіді — у месенджері</h3>
        <p class="mt-1" style="color:var(--muted-dark)">Записатися на навчання, отримати корисну інформацію та створити заявку — у кілька дотиків.</p>
        <span class="link-arrow mt-3">Відкрити бот ${icon('external')}</span>
      </a>
    </div>
  </div>
</section>`;

  const faq = `
<section class="section section--white" aria-labelledby="faq-h">
  <div class="container grid" style="grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(2rem,1rem + 4vw,5rem)" data-faq-layout>
    <div${reveal()}>
      <span class="eyebrow">Питання</span>
      <h2 id="faq-h" class="mt-2">Відповідаємо на часті питання</h2>
      <p class="lead mt-2">Не знайшли відповідь? Зателефонуйте у філію або залиште заявку — адміністратор усе пояснить.</p>
      <div class="cluster mt-4"><a class="btn btn--dark" href="#zapys" data-lead="faq">Поставити питання</a><a class="link-arrow" href="/pytannia/">Усі питання ${icon('arrow')}</a></div>
    </div>
    <div${reveal(0.08)}>${faqList(faqBy('cost', 'age', 'hours', 'theory', 'extra-costs', 'docs'))}</div>
  </div>
</section>`;

  const schema = [{
    '@context': 'https://schema.org', '@type': 'DrivingSchool', name: SITE.name, url: SITE.url + '/',
    description: 'Ліцензована автошкола з 6 філіями у Броварах, Борисполі, Переяславі та Березані. Навчання на права категорії B.',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: SITE.google.count },
    priceRange: '35 000–41 000 грн',
    department: BRANCHES.map((b) => ({ '@type': 'DrivingSchool', name: `${SITE.name} — ${b.name}`, telephone: '+38' + b.phones[0].replace(/\D/g, ''), address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: CITIES.find((c) => c.key === b.city).name, addressRegion: 'Київська область', addressCountry: 'UA' } })),
  }];

  return {
    path: '/',
    title: 'Автошкола «Авто Сіті» — права категорії B у Броварах, Борисполі, Переяславі, Березані',
    description: 'Ліцензована автошкола з 6 філіями на Київщині. Теорія + практика «під ключ» від 35 000 грн, механіка або автомат, старт нових груп щотижня. Запишіться онлайн.',
    body: hero + trust + branches + pricing + features + stepsSection() + fleet + reviews + offers + faq + ctaBand(),
    schema,
  };
}
