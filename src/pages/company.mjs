import { icon, esc, uah, telHref, breadcrumbs } from '../layout.mjs';
import { SITE, CITIES, BRANCHES, ADVANTAGES, TEAM, REVIEWS, FLEET, FLEET_OTHER, FAQ, NEWS, NAV, branchesOf, cityOf } from '../data.mjs';
import { reveal, sectionHead, pageHero, faqList, ctaBand, fleetGrid, reviewCard, personCard, branchCard, googleMapsLink } from '../components.mjs';

const H = (label, href) => breadcrumbs([{ label: 'Головна', href: '/' }, { label, href }]);
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

/* ---------------- Про автошколу + команда ---------------- */
function about() {
  const body = pageHero({
    crumbs: H('Про автошколу', '/pro-avtoshkolu/'),
    eyebrow: 'Про нас',
    title: 'Ліцензована автошкола з 6 філіями на Київщині',
    lead: '«Авто Сіті» навчає водінню в Броварах, Борисполі, Переяславі та Березані. Досвідчені інструктори, зручний графік, теорія та практика «під ключ».',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="about-hero">Записатися на навчання ${icon('arrow')}</a>`,
    aside: `<dl class="facts"><div><dt>Філій</dt><dd>6</dd></div><div><dt>Міст</dt><dd>4</dd></div><div><dt>Google-карти</dt><dd>${SITE.google.rating} ★</dd></div><div><dt>Оцінок</dt><dd>${SITE.google.count}</dd></div></dl>`,
  }) + `
<section class="section section--white" aria-labelledby="adv-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Наші переваги', title: 'Чому обирають «Авто Сіті»', id: 'adv-h' })}
    <div class="grid grid-3">${ADVANTAGES.map((a, i) => `<div class="card${i === 0 ? ' card--dark on-dark' : ''}"${reveal(i * 0.05)}><div class="icon" style="width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:${i === 0 ? 'rgba(255,255,255,.08)' : 'var(--paper)'}">${icon(a.icon, 'i', ' style="color:var(--brand);width:24px;height:24px"')}</div><h3 class="h4 mt-3">${esc(a.title)}</h3><p class="mt-1" style="color:${i === 0 ? 'var(--muted-dark)' : 'var(--muted)'}">${esc(a.text)}</p></div>`).join('')}
      <a class="card card-link span-2" href="${SITE.telegramBot}" target="_blank" rel="noopener" style="background:var(--brand);color:#fff;border-color:var(--brand)"${reveal(0.25)}><div style="width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:rgba(255,255,255,.16)">${icon('telegram', 'i', ' style="width:24px;height:24px"')}</div><h3 class="h4 mt-3">Telegram-бот для запису</h3><p class="mt-1" style="color:rgba(255,255,255,.85)">Запис, корисна інформація та заявки — у месенджері.</p></a>
    </div>
  </div>
</section>
<section class="section" id="komanda" aria-labelledby="team-h">
  <div class="container">
    ${sectionHead({ eyebrow: 'Команда', title: 'Інструктори та викладачі', lead: 'Директор, заступники, адміністратори, викладачі теорії та курсу домедичної допомоги, інструктори з водіння — люди, яких випускники дякують поіменно.', id: 'team-h' })}
    <div class="team"${reveal()}>${TEAM.management.map(personCard).join('')}</div>
    ${CITIES.map((c) => `<h3 class="h4 mt-5" style="margin-bottom:1rem">${esc(c.name)}</h3><div class="team"${reveal()}>${(TEAM[c.key] || []).map(personCard).join('')}</div>`).join('')}
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/pro-avtoshkolu/',
    title: 'Про автошколу «Авто Сіті» — 6 філій на Київщині, команда, переваги',
    description: '«Авто Сіті» — ліцензована автошкола з 6 філіями у Броварах, Борисполі, Переяславі та Березані. Наші переваги, інструктори та викладачі.',
    body,
  };
}

/* ---------------- Автопарк ---------------- */
function avtopark() {
  const body = pageHero({
    crumbs: H('Автопарк', '/avtopark/'),
    eyebrow: 'Навчальні автомобілі',
    title: 'Наш автопарк: механіка та автомат',
    lead: 'Всі навчальні автомобілі автошколи мають розпізнавальний знак «Навчальний транспортний засіб». Ви самостійно обираєте авто для практичних занять.',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="fleet-hero">Записатися на практику ${icon('arrow')}</a>`,
  }) + `
<section class="section section--white" aria-label="Автомобілі">
  <div class="container">
    ${fleetGrid()}
    <p class="text-muted mt-4"${reveal()}>Також в автопарку: ${FLEET_OTHER.map(esc).join(', ')}. Наявність авто у конкретній філії уточнюйте в адміністратора.</p>
  </div>
</section>
${ctaBand({ title: 'Оберіть авто та час занять' })}`;
  return {
    path: '/avtopark/',
    title: 'Автопарк автошколи «Авто Сіті» — навчальні авто з механікою та автоматом',
    description: 'Навчальні автомобілі «Авто Сіті»: Skoda Fabia, Skoda Octavia, Kia Rio, Hyundai Elantra, Toyota Auris, Kia Cerato та інші — механіка та автомат у Броварах, Борисполі, Переяславі, Березані.',
    body,
  };
}

/* ---------------- Відгуки ---------------- */
function vidhuky() {
  const counts = Object.fromEntries(CITIES.map((c) => [c.key, REVIEWS.filter((r) => r.city === c.key).length]));
  const body = pageHero({
    crumbs: H('Відгуки', '/vidhuky/'),
    eyebrow: 'Відгуки',
    title: 'Відгуки про автошколу «Авто Сіті»',
    lead: `${SITE.google.rating} ★ у Google-картах — ${SITE.google.count} оцінок по шести філіях. Випускники дякують інструкторам і викладачам поіменно.`,
    aside: `<div class="grid grid-2">${CITIES.map((c) => `<div class="rating-box"><span class="score">${esc(c.google.rating)}</span><div><b>${esc(c.name)}</b><div class="text-muted" style="font-size:.8125rem">${c.google.count} оцінок у Google</div></div></div>`).join('')}</div>`,
  }) + `
<section class="section section--white" aria-label="Відгуки випускників">
  <div class="container">
    <div class="tabs" data-review-filter role="group" aria-label="Фільтр за містом"${reveal()}>
      <button class="tab" type="button" data-filter="all" aria-pressed="true">Усі <span class="count">${REVIEWS.length}</span></button>
      ${CITIES.filter((c) => counts[c.key]).map((c) => `<button class="tab" type="button" data-filter="${c.key}" aria-pressed="false">${esc(c.name)} <span class="count">${counts[c.key]}</span></button>`).join('')}
    </div>
    <div class="reviews-grid mt-4">${REVIEWS.map(reviewCard).join('')}</div>
    <div class="callout callout--neutral mt-4"${reveal()}>${icon('star')}<p>Навчались у нас? Залиште відгук про свою філію в Google-картах — це допомагає іншим обрати автошколу. ${BRANCHES.map((b) => `<a href="${googleMapsLink(b)}" target="_blank" rel="noopener">${esc(cityOf(b.city).name)}, ${esc(b.short)}</a>`).join(' · ')}</p></div>
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/vidhuky/',
    title: 'Відгуки про автошколу «Авто Сіті» — 4,9 ★ у Google',
    description: 'Відгуки випускників автошколи «Авто Сіті» про інструкторів та викладачів у Броварах, Борисполі, Переяславі та Березані. Рейтинг 4,9 ★ у Google-картах.',
    body,
  };
}

/* ---------------- FAQ ---------------- */
function pytannia() {
  const body = pageHero({
    crumbs: H('Питання і відповіді', '/pytannia/'),
    eyebrow: 'FAQ',
    title: 'Поширені запитання про навчання',
    lead: 'Вік, ціни, розклад, документи та іспити — коротко і по суті. Не знайшли відповідь? Зателефонуйте у свою філію.',
  }) + `
<section class="section section--white" aria-label="Питання"><div class="container" style="max-width:900px">${faqList(FAQ)}</div></section>
${ctaBand({ title: 'Залишились питання?', lead: 'Залиште номер — адміністратор філії зателефонує та відповість на всі питання про навчання.' })}`;
  return {
    path: '/pytannia/',
    title: 'Поширені запитання про навчання в автошколі «Авто Сіті»',
    description: 'Відповіді на часті питання: з якого віку можна навчатися, скільки коштує курс, скільки годин практики, як проходять іспити в ТСЦ МВС, які документи потрібні.',
    body,
  };
}

/* ---------------- Новини ---------------- */
function novyny() {
  const body = pageHero({
    crumbs: H('Новини', '/novyny/'),
    eyebrow: 'Оголошення',
    title: 'Новини та оголошення',
    lead: 'Спеціальні пропозиції, оновлення автопарку та новини філій.',
  }) + `
<section class="section section--white" aria-label="Новини">
  <div class="container" style="max-width:900px">
    <div class="callout mb-4"${reveal()}>${icon('calendar')}<p><b>Набір у нові групи триває щотижня</b> у всіх філіях: денні, вечірні, вихідні та дистанційні групи. Дату старту найближчої групи уточнить адміністратор.</p></div>
    <div class="stack mt-4" style="--stack:1rem">
    ${NEWS.map((n, i) => `<article class="card"${reveal(i * 0.04)}>${n.date ? `<time class="text-muted" datetime="${n.date}" style="font-size:.875rem">${fmtDate(n.date)}</time>` : ''}<h2 class="h3 ${n.date ? 'mt-1' : ''}">${esc(n.title)}</h2><p class="text-muted mt-2">${esc(n.text)}</p>${n.link ? `<a class="link-arrow mt-3" href="${n.link.href}" target="_blank" rel="noopener">${esc(n.link.label)} ${icon('external')}</a>` : ''}</article>`).join('')}
    </div>
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/novyny/',
    title: 'Новини та оголошення автошколи «Авто Сіті»',
    description: 'Набір у нові групи, знижки для військовослужбовців, оновлення автопарку та інші новини автошколи «Авто Сіті».',
    body,
  };
}

/* ---------------- Контакти ---------------- */
function kontakty() {
  const body = pageHero({
    crumbs: H('Контакти', '/kontakty/'),
    eyebrow: 'Контакти',
    title: 'Телефони та адреси філій',
    lead: 'Зателефонуйте у найближчу філію або напишіть у Telegram-бот — адміністратор підбере групу та відповість на питання.',
    actions: `<a class="btn btn--lg" href="#zapys" data-lead="contacts-hero">Залишити заявку ${icon('arrow')}</a><a class="btn btn--lg btn--outline" href="${SITE.telegramBot}" target="_blank" rel="noopener">${icon('telegram')} Telegram-бот</a>`,
  }) + `
<section class="section section--white" aria-label="Філії">
  <div class="container">
    ${CITIES.map((c) => `<div class="mt-5"${reveal()}><div class="cluster" style="justify-content:space-between;margin-bottom:1rem"><h2 class="h3">${esc(c.name)}</h2><a class="link-arrow" href="${c.path}">Сторінка міста ${icon('arrow')}</a></div><div class="grid grid-2">${branchesOf(c.key).map((b) => branchCard(b)).join('')}</div></div>`).join('')}
  </div>
</section>
${ctaBand()}`;
  return {
    path: '/kontakty/',
    title: 'Контакти автошколи «Авто Сіті» — телефони та адреси 6 філій',
    description: 'Адреси та телефони філій «Авто Сіті»: Бровари (Героїв України, 21а; Ярослава Мудрого, 14), Бориспіль (Київський Шлях, 14), Переяслав (Б. Хмельницького, 32 та 137а), Березань (Дородніцина, 10).',
    body,
  };
}

/* ---------------- Політика конфіденційності ---------------- */
function privacy() {
  const body = pageHero({ crumbs: H('Політика конфіденційності', '/polityka-konfidentsiinosti/'), title: 'Політика конфіденційності' }) + `
<section class="section section--white section--tight"><div class="container"><div class="prose">
  <p>Ця політика пояснює, як автошкола «Авто Сіті» обробляє дані, які ви залишаєте на сайті.</p>
  <h2>Які дані ми отримуємо</h2>
  <p>Ім’я, номер телефону, обрану філію та тип коробки передач — лише ті дані, які ви самостійно вказуєте у формі заявки.</p>
  <h2>Навіщо</h2>
  <p>Щоб зв’язатися з вами, відповісти на питання та записати на навчання в обрану філію. Ми не передаємо ваші дані третім особам для рекламних цілей.</p>
  <h2>Ваші права</h2>
  <p>Ви можете попросити уточнити, змінити або видалити свої дані, зателефонувавши у будь-яку філію автошколи.</p>
  <p class="text-muted">Текст політики підготовлено як базовий шаблон — перед запуском його варто узгодити з юристом автошколи.</p>
</div></div></section>
${ctaBand()}`;
  return { path: '/polityka-konfidentsiinosti/', title: 'Політика конфіденційності | Автошкола «Авто Сіті»', description: 'Як автошкола «Авто Сіті» обробляє персональні дані, залишені у формах заявок на сайті.', body, priority: '0.2' };
}

/* ---------------- Карта сайту ---------------- */
function sitemap() {
  const groups = [
    { title: 'Навчання', links: [['/navchannia/', 'Як проходить навчання'], ['/navchannia/#dokumenty', 'Необхідні документи'], ['/vartist/', 'Вартість навчання'], ['/dodatkovi-uroky/', 'Додаткові уроки водіння'], ['/pidhotovka-do-ispytu/', 'Тести ПДР та підготовка до іспиту'], ['/pytannia/', 'Питання і відповіді']] },
    { title: 'Філії', links: [['/filii/', 'Усі філії'], ...CITIES.map((c) => [c.path, 'Автошкола ' + c.name])] },
    { title: 'Автошкола', links: [['/pro-avtoshkolu/', 'Про автошколу'], ['/pro-avtoshkolu/#komanda', 'Наша команда'], ['/avtopark/', 'Автопарк'], ['/vidhuky/', 'Відгуки'], ['/novyny/', 'Новини'], ['/kontakty/', 'Контакти'], ['/polityka-konfidentsiinosti/', 'Політика конфіденційності']] },
  ];
  const body = pageHero({ crumbs: H('Карта сайту', '/sitemap/'), title: 'Карта сайту' }) + `
<section class="section section--white section--tight"><div class="container grid grid-3">
  ${groups.map((g) => `<div><h2 class="h4">${esc(g.title)}</h2><ul class="check-list mt-3">${g.links.map(([h, l]) => `<li>${icon('arrow')}<a href="${h}">${esc(l)}</a></li>`).join('')}</ul></div>`).join('')}
</div></section>
${ctaBand()}`;
  return { path: '/sitemap/', title: 'Карта сайту | Автошкола «Авто Сіті»', description: 'Карта сайту автошколи «Авто Сіті»: навчання, ціни, філії у Броварах, Борисполі, Переяславі та Березані, відгуки, контакти.', body, priority: '0.3' };
}

/* ---------------- 404 ---------------- */
function notFound() {
  const body = `<section class="section"><div class="container" style="max-width:720px;text-align:center">
    <p class="eyebrow" style="justify-content:center">Помилка 404</p>
    <h1 class="mt-2">Схоже, ви з’їхали з маршруту</h1>
    <p class="lead mt-3" style="margin-inline:auto">Такої сторінки немає. Поверніться на головну або оберіть потрібний розділ.</p>
    <div class="cluster mt-4" style="justify-content:center"><a class="btn btn--lg" href="/">На головну</a><a class="btn btn--lg btn--outline" href="/filii/">Обрати філію</a></div>
    <div class="cluster mt-4" style="justify-content:center">${NAV.map((n) => `<a class="badge" href="${n.href}" style="text-decoration:none">${esc(n.label)}</a>`).join('')}</div>
  </div></section>
${ctaBand()}`;
  return { path: '/404.html', file: '404.html', title: 'Сторінку не знайдено | Автошкола «Авто Сіті»', description: 'Сторінку не знайдено.', body, noindex: true };
}

export default function company() {
  return [about(), avtopark(), vidhuky(), pytannia(), novyny(), kontakty(), privacy(), sitemap(), notFound()];
}
