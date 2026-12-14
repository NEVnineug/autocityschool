import { icon, esc, uah, telHref, breadcrumbs } from '../layout.mjs';
import { SITE, CITIES, BRANCHES, PRICE_GROUPS, GROUP_FORMATS, DOCUMENTS, FAQ, faqBy, USEFUL_LINKS, branchesOf, cityOf } from '../data.mjs';
import { reveal, sectionHead, pageHero, priceCards, includedAndExtras, stepsSection, faqList, ctaBand, branchSelector, branchCard } from '../components.mjs';

const H = (label, href) => breadcrumbs([{ label: 'Головна', href: '/' }, { label, href }]);

/* ---------------- Навчання ---------------- */
function navchannia() {
  const body = pageHero({
    crumbs: H('Навчання', '/navchannia/'),
    eyebrow: 'Категорія B',
    title: 'Як проходить навчання в «Авто Сіті»',
    lead: 'Навчання складається з двох етапів — теоретичного та практичного курсу. Після них ви складаєте іспити в автошколі, а потім — у сервісному центрі МВС.',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="navchannia-hero">Записатися на курс ${icon('arrow')}</a><a class="btn btn--lg btn--outline" href="/vartist/">Вартість навчання</a>`,
    aside: `<dl class="facts">
      <div><dt>Теорія</dt><dd>40 годин</dd></div>
      <div><dt>Практика</dt><dd>40 год мех. / 38–40 год авт.</dd></div>
      <div><dt>Заняття</dt><dd>60 хвилин</dd></div>
      <div><dt>Вік</dt><dd>з 16 років</dd></div>
    </dl>`,
  }) + `
<section class="section section--white" aria-labelledby="th-h">
  <div class="container grid grid-2" style="gap:clamp(2rem,1rem + 4vw,5rem);align-items:start">
    <div${reveal()}>
      <span class="eyebrow">Етап 1</span>
      <h2 id="th-h" class="mt-2" style="font-size:var(--step-3)">Теоретичний курс</h2>
      <div class="prose mt-3">
        <p>Теорію викладають у невеликих групах — так викладач приділяє увагу кожному і встигає повторити складні теми. Заняття проходять за розкладом обраної групи.</p>
        <p>Після теоретичної підготовки в автошколі слухач складає іспит з теорії в територіальному сервісному центрі МВС: 20 питань, допускається не більше 2 помилок.</p>
      </div>
    </div>
    <div class="grid grid-2"${reveal(0.08)}>
      ${GROUP_FORMATS.map((g) => `<div class="card card--flat"><h3 class="h4">${esc(g.title)}</h3><p class="text-muted mt-1" style="font-size:.9375rem">${esc(g.text)}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="pr-h">
  <div class="container grid grid-2" style="gap:clamp(2rem,1rem + 4vw,5rem);align-items:start">
    <div${reveal()}>
      <span class="eyebrow">Етап 2</span>
      <h2 id="pr-h" class="mt-2" style="font-size:var(--step-3)">Практичний курс</h2>
      <div class="prose mt-3">
        <p>40 годин практики з механічною коробкою передач або 38–40 годин з автоматичною (залежно від філії). Одне практичне заняття триває 60 хвилин.</p>
        <p>Практичні заняття проходять за графіком черговості, який ви погоджуєте з інструктором. Ви самостійно обираєте автомобіль, дату та час.</p>
        <p>Для практичних занять потрібно скласти теоретичний іспит у ТСЦ МВС та подати дійсну медичну довідку (форма 083/о).</p>
      </div>
    </div>
    <div class="card"${reveal(0.08)}>
      <h3 class="h4">Практичний іспит у ТСЦ МВС</h3>
      <ul class="check-list mt-3">
        <li>${icon('check')}<span><b>Етап 1.</b> Майданчик для навчання початкового керування.</span></li>
        <li>${icon('check')}<span><b>Етап 2.</b> Контрольний маршрут в умовах дорожнього руху.</span></li>
      </ul>
      <div class="divider-road mt-4"></div>
      <p class="text-muted mt-3" style="font-size:.9375rem">Державні збори: теорія — 250 грн, водіння — 420 грн.</p>
    </div>
  </div>
</section>
${stepsSection({ cta: true })}
<section class="section section--white" id="dokumenty" aria-labelledby="doc-h">
  <div class="container grid grid-2" style="gap:clamp(2rem,1rem + 4vw,5rem);align-items:start">
    <div${reveal()}>
      <span class="eyebrow">Вступ</span>
      <h2 id="doc-h" class="mt-2" style="font-size:var(--step-3)">Необхідні документи</h2>
      <p class="lead mt-2">Підготуйте їх до початку навчання — адміністратор філії допоможе із заявою.</p>
      <div class="callout callout--neutral mt-4">${icon('info')}<p>Вік: навчатися водінню можна з 16 років за відсутності медичних протипоказань. На категорію B навчають осіб, які на момент закінчення підготовки досягнуть 18 років.</p></div>
      <div class="callout mt-2">${icon('medical')}<p>Медична довідка — встановленого зразка (форма 083/о) згідно з наказом МОЗ та МВС № 65/80 від 31.01.2013.</p></div>
    </div>
    <ol class="card" style="list-style:none;margin:0;display:grid;gap:0;padding:.5rem clamp(1.25rem,1rem + 1vw,2rem)"${reveal(0.08)}>
      ${DOCUMENTS.map((d, i) => `<li style="display:grid;grid-template-columns:40px 1fr;gap:1rem;padding:1rem 0;${i ? 'border-top:1px dashed var(--line)' : ''}"><span style="font-family:var(--font-display);font-weight:700;color:var(--brand)">${String(i + 1).padStart(2, '0')}</span><span>${esc(d)}</span></li>`).join('')}
    </ol>
  </div>
</section>
<section class="section" aria-labelledby="nfaq-h">
  <div class="container" style="max-width:900px">
    ${sectionHead({ eyebrow: 'Питання', title: 'Часті питання про навчання', id: 'nfaq-h' })}
    ${faqList(faqBy('age', 'hours', 'theory', 'practice', 'exam', 'payment'))}
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/navchannia/',
    title: 'Навчання на права категорії B — етапи, розклад, документи | «Авто Сіті»',
    description: 'Як проходить навчання в автошколі «Авто Сіті»: теорія 40 годин (денні, вечірні, вихідні та онлайн-групи), 40 годин практики, іспити в ТСЦ МВС, перелік документів.',
    body,
  };
}

/* ---------------- Вартість ---------------- */
function vartist() {
  const body = pageHero({
    crumbs: H('Вартість', '/vartist/'),
    eyebrow: 'Ціни 2026',
    title: 'Вартість навчання на права категорії B',
    lead: 'Фіксована ціна «під ключ»: теорія, практика, навчальна література, пальне та обслуговування авто. Без прихованих доплат.',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="vartist-hero">Записатися на навчання ${icon('arrow')}</a>`,
  }) + `
<section class="section section--white" aria-label="Ціни за містами">
  <div class="container">
    ${priceCards()}
    ${includedAndExtras()}
  </div>
</section>
<section class="section" aria-labelledby="cmp-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Порівняння', title: 'Ціни у всіх філіях', id: 'cmp-h' })}
    <div class="table-scroll card" style="padding:0 clamp(.75rem,.5rem + 1vw,1.5rem)"${reveal()}>
      <table class="price-table">
        <caption class="sr-only">Вартість навчання на категорію B у філіях</caption>
        <thead><tr><th scope="col">Місто</th><th scope="col" class="num">Теорія</th><th scope="col" class="num">Практика мех.</th><th scope="col" class="num">Практика авт.</th><th scope="col" class="num">Разом мех.</th><th scope="col" class="num">Разом авт.</th><th scope="col" class="num">Дод. година</th></tr></thead>
        <tbody>${CITIES.map((c) => { const p = branchesOf(c.key)[0].price; return `<tr><th scope="row"><a href="${c.path}">${esc(c.name)}</a></th><td class="num">${uah(p.theory)}</td><td class="num">${uah(p.manual)}<br><span class="text-muted" style="font-size:.8125rem">${p.manualHours} год</span></td><td class="num">${uah(p.auto)}<br><span class="text-muted" style="font-size:.8125rem">${p.autoHours} год</span></td><td class="num"><b>${uah(p.totalManual)}</b></td><td class="num"><b>${uah(p.totalAuto)}</b></td><td class="num">${uah(p.extraHour)}</td></tr>`; }).join('')}</tbody>
      </table>
    </div>
    <div class="grid grid-2 mt-4">
      <div class="callout"${reveal()}>${icon('shield')}<p><b>Знижка 1 000 грн</b> на теоретичний курс для військовослужбовців та членів їхніх сімей.</p></div>
      <div class="callout callout--neutral"${reveal(0.06)}>${icon('wallet')}<p><b>Оплата частинами:</b> перший платіж — за теорію до початку курсу, практика оплачується окремо перед початком водіння.</p></div>
    </div>
  </div>
</section>
<section class="section section--white" aria-labelledby="vfaq-h">
  <div class="container" style="max-width:900px">
    ${sectionHead({ eyebrow: 'Питання', title: 'Питання про оплату', id: 'vfaq-h' })}
    ${faqList(faqBy('cost', 'extra-costs', 'payment', 'discount', 'hours'))}
  </div>
</section>
${ctaBand({ title: 'Дізнайтесь дату старту найближчої групи' })}`;
  return {
    path: '/vartist/',
    title: 'Вартість навчання в автошколі — ціни на права категорії B | «Авто Сіті»',
    description: 'Ціни на навчання категорії B: Бровари та Бориспіль — 39 000 грн (механіка) / 41 000 грн (автомат), Переяслав та Березань — 35 000 грн. Пальне та література включені.',
    body,
  };
}

/* ---------------- Філії ---------------- */
function filii() {
  const body = pageHero({
    crumbs: H('Філії', '/filii/'),
    eyebrow: 'Київська область',
    title: 'Автошколи «Авто Сіті» на Київщині',
    lead: 'Оберіть місто, щоб побачити філії, ціни та контакти. Шість філій у Броварах, Борисполі, Переяславі та Березані.',
  }) + `
<section class="section section--white" aria-label="Вибір філії"><div class="container">${branchSelector()}</div></section>
<section class="section" aria-labelledby="all-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Усі адреси', title: 'Шість філій — один стандарт навчання', id: 'all-h' })}
    <div class="grid grid-2">${BRANCHES.map((b) => `<div${reveal()}>${branchCard(b, { showCity: true })}</div>`).join('')}</div>
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/filii/',
    title: 'Філії автошколи «Авто Сіті» — Бровари, Бориспіль, Переяслав, Березань',
    description: 'Адреси, телефони та ціни всіх 6 філій автошколи «Авто Сіті» в Київській області. Оберіть найближчу філію та запишіться на навчання.',
    body,
  };
}

/* ---------------- Додаткові уроки ---------------- */
function dodatkovi() {
  const body = pageHero({
    crumbs: H('Додаткові уроки', '/dodatkovi-uroky/'),
    eyebrow: 'Для водіїв з посвідченням',
    title: 'Додаткові уроки водіння з інструктором',
    lead: 'Вже маєте права, але після іспиту чи довгої перерви за кермом почуваєтесь невпевнено? Додаткові заняття — це практика саме там, де вам потрібно.',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="extra-hero" data-service="Додаткові уроки водіння" data-title="Запис на додаткові уроки">Записатися на урок ${icon('arrow')}</a>`,
    aside: `<div class="card"><h2 class="h4">Що потрібно</h2><ul class="check-list mt-3"><li>${icon('check')}<span>Посвідчення водія категорії B (або учнівське посвідчення)</span></li><li>${icon('check')}<span>Документ, що посвідчує особу</span></li></ul></div>`,
  }) + `
<section class="section" aria-labelledby="what-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Що відпрацюємо', title: 'Практика під ваше завдання', id: 'what-h' })}
    <div class="grid grid-4">${[['car', 'Паркування', 'Паралельне, заднім ходом, у тісних дворах.'], ['users', 'Щільний міський потік', 'Впевнені перестроювання та проїзд перехресть.'], ['route', 'Виїзд на трасу', 'Швидкість, обгони, вихід і з’їзд з траси.'], ['clock', 'Темна пора доби', 'Керування ввечері та вночі, робота зі світлом.']].map(([ic, t, d], i) => `<div class="card"${reveal(i * 0.05)}>${icon(ic, 'i', ' style="width:28px;height:28px;color:var(--brand)"')}<h3 class="h4 mt-3">${t}</h3><p class="text-muted mt-1" style="font-size:.9375rem">${d}</p></div>`).join('')}</div>
    <div class="grid grid-2 mt-4">
      <div class="callout callout--neutral"${reveal()}>${icon('user')}<p>Заняття з тим самим інструктором, що вів ваш курс, або новим — на вибір.</p></div>
      <div class="callout callout--neutral"${reveal(0.06)}>${icon('clock')}<p>Стандартно 1–2 години — тривалість обираєте разом з інструктором. Доступно у всіх 4 містах.</p></div>
    </div>
  </div>
</section>
<section class="section section--white" aria-labelledby="ex-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Вартість', title: 'Вартість години додаткового заняття у вашому місті', id: 'ex-h' })}
    <div class="grid grid-4">${CITIES.map((c, i) => `<div class="card"${reveal(i * 0.05)}><span class="eyebrow">${esc(c.name)}</span><p style="font-family:var(--font-display);font-size:var(--step-2);font-weight:700;letter-spacing:-.04em;margin-top:.75rem;white-space:nowrap">${uah(branchesOf(c.key)[0].price.extraHour)}</p><p class="text-muted" style="font-size:.9375rem">за 1 годину (60 хв)</p><a class="btn btn--sm btn--dark mt-3" href="#zapys" data-lead="extra-${c.key}" data-branch="${branchesOf(c.key)[0].key}" data-service="Додаткові уроки водіння" data-title="Додаткові уроки: ${esc(c.name)}">Записатися</a></div>`).join('')}</div>
  </div>
</section>
${ctaBand({ title: 'Запишіться на додатковий урок', lead: 'Залиште контакти — адміністратор підбере інструктора, авто та зручний час.', service: 'Додаткові уроки водіння' })}`;
  return {
    path: '/dodatkovi-uroky/',
    title: 'Додаткові уроки водіння з інструктором — Бровари, Бориспіль, Переяслав, Березань',
    description: 'Додаткові заняття з водіння для власників посвідчення категорії B: від 1 000 грн/год у Переяславі та Березані, 1 500 грн/год у Броварах та Борисполі.',
    body,
  };
}

/* ---------------- Підготовка до іспиту ---------------- */
function pidhotovka() {
  const body = pageHero({
    crumbs: H('Підготовка до іспиту', '/pidhotovka-do-ispytu/'),
    eyebrow: 'Корисні посилання',
    title: 'Тести ПДР та підготовка до іспиту',
    lead: 'Готуйтеся до складання іспиту з теорії легко і просто: офіційні тести, інформація від сервісних центрів МВС та наш Telegram-бот.',
  }) + `
<section class="section section--white" aria-label="Посилання">
  <div class="container grid grid-3">
    ${USEFUL_LINKS.map((l, i) => `<a class="card card-link" href="${l.href}" target="_blank" rel="noopener"${reveal(i * 0.06)}><span class="badge">${icon('external')} ${esc(new URL(l.href).hostname)}</span><h2 class="h3 mt-3">${esc(l.title)}</h2><p class="text-muted mt-1">${esc(l.text)}</p></a>`).join('')}
  </div>
</section>
<section class="section" aria-labelledby="exam-h">
  <div class="container" style="max-width:900px">
    ${sectionHead({ eyebrow: 'Іспит', title: 'Як проходять іспити в ТСЦ МВС', id: 'exam-h' })}
    ${faqList(faqBy('exam', 'practice', 'extra-costs', 'age'))}
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/pidhotovka-do-ispytu/',
    title: 'Тести ПДР і підготовка до іспиту в ТСЦ МВС | Автошкола «Авто Сіті»',
    description: 'Корисні посилання для підготовки до теоретичного іспиту: офіційні тести ПДР, сайт ГСЦ МВС, Telegram-бот автошколи «Авто Сіті».',
    body,
  };
}

export default function learning() {
  return [navchannia(), vartist(), filii(), dodatkovi(), pidhotovka()];
}
