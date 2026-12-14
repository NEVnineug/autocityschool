/* Авто Сіті — інтерактив сайту. Без залежностей, ~ES2019. */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var CFG = window.ACS || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Шапка: стан при скролі, мобільне меню, дропдаун ---------- */
  var header = $('.header');
  var actionBar = $('.action-bar');
  var onScroll = function () {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (actionBar) actionBar.classList.toggle('is-visible', y > 420);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('.burger');
  var setMenu = function (open) {
    doc.classList.toggle('menu-open', open);
    if (burger) { burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню'); }
    var mm = $('#mobile-menu'); if (mm) mm.inert = !open;
  };
  if (burger) {
    setMenu(false);
    burger.addEventListener('click', function () { setMenu(!doc.classList.contains('menu-open')); });
    $$('#mobile-menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024) setMenu(false); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setMenu(false);
      $$('.nav-item.is-open').forEach(function (n) { n.classList.remove('is-open'); n.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false'); });
    }
  });
  $$('.nav-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.nav-item');
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) {
    $$('.nav-item.is-open').forEach(function (n) { if (!n.contains(e.target)) { n.classList.remove('is-open'); n.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false'); } });
  });

  /* ---------- Таби (міста, маршрут філій) ---------- */
  $$('[data-tabs]').forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    var activate = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) { panel.hidden = !on; if (on) { panel.classList.remove('swap-anim'); void panel.offsetWidth; panel.classList.add('swap-anim'); } }
      });
      if (focus) tab.focus();
      root.dispatchEvent(new CustomEvent('tabchange', { detail: { key: tab.dataset.key } }));
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { activate(t); });
      t.addEventListener('keydown', function (e) {
        var dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
        if (dir) { e.preventDefault(); activate(tabs[(i + dir + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); activate(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); activate(tabs[tabs.length - 1], true); }
      });
    });
  });

  /* ---------- Hero: перемикач міста оновлює заголовок, ціну, телефон, форму ---------- */
  var heroCities = $('[data-hero-cities]');
  if (heroCities && CFG.cities) {
    var swap = $('.city-swap');
    var priceEl = $('[data-hero-price]');
    var priceNote = $('[data-hero-price-note]');
    var heroForm = $('#hero-form');
    $$('button[data-city]', heroCities).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = CFG.cities[b.dataset.city]; if (!c) return;
        $$('button[data-city]', heroCities).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (swap) { swap.textContent = c.loc; swap.classList.remove('swap-anim'); void swap.offsetWidth; swap.classList.add('swap-anim'); }
        if (priceEl) priceEl.textContent = c.priceFrom;
        if (priceNote) priceNote.textContent = c.priceNote;
        if (heroForm) { var sel = heroForm.querySelector('select[name="branch"]'); if (sel) { sel.value = c.firstBranch; sel.dispatchEvent(new Event('change')); } }
      });
    });
  }

  /* ---------- Відгуки: кнопки прокрутки ---------- */
  $$('[data-carousel]').forEach(function (wrap) {
    var track = $('.reviews-track', wrap);
    var step = function () { var card = track.firstElementChild; return card ? card.getBoundingClientRect().width + 20 : 320; };
    var prev = $('[data-prev]', wrap), next = $('[data-next]', wrap);
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  });

  /* ---------- Фільтр відгуків за містом ---------- */
  var rf = $('[data-review-filter]');
  if (rf) {
    $$('button', rf).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', rf).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var key = b.dataset.filter;
        $$('[data-review-city]').forEach(function (r) { r.hidden = key !== 'all' && r.dataset.reviewCity !== key; });
      });
    });
  }

  /* ---------- Поява блоків під час скролу ---------- */
  var reveal = $$('[data-reveal]');
  if ('IntersectionObserver' in window && reveal.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else { reveal.forEach(function (el) { el.classList.add('is-in'); }); }

  /* ---------- Карта: завантаження iframe тільки за кліком (швидкість) ---------- */
  $$('[data-map]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var frame = btn.closest('.map-frame');
      var ifr = document.createElement('iframe');
      ifr.src = btn.dataset.map; ifr.title = btn.dataset.title || 'Карта'; ifr.loading = 'lazy'; ifr.referrerPolicy = 'no-referrer-when-downgrade';
      frame.innerHTML = ''; frame.appendChild(ifr);
    });
  });

  /* ---------- Форми заявки ---------- */
  var formatPhone = function (v) {
    var d = v.replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(3); else if (d.indexOf('80') === 0) d = d.slice(2);
    if (d.charAt(0) === '0') d = d.slice(1);
    d = d.slice(0, 9);
    var out = '+380';
    if (d.length) out += ' (' + d.slice(0, 2);
    if (d.length >= 2) out += ')';
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += '-' + d.slice(5, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    return out;
  };
  var digits = function (v) { return v.replace(/\D/g, ''); };

  $$('input[type="tel"]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+380 ('; });
    inp.addEventListener('blur', function () { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', function () {
      var pos = inp.value.length - inp.selectionStart;
      inp.value = formatPhone(inp.value);
      try { inp.setSelectionRange(inp.value.length - pos, inp.value.length - pos); } catch (e) {}
    });
  });

  var setErr = function (field, msg) {
    var wrap = field.closest('.field'); if (!wrap) return;
    wrap.classList.toggle('is-invalid', !!msg);
    var e = wrap.querySelector('.field-error'); if (e) e.textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  var validate = function (form) {
    var ok = true, first = null;
    $$('[required]', form).forEach(function (f) {
      var msg = '';
      if (f.type === 'tel') { if (digits(f.value).length !== 12) msg = 'Вкажіть номер повністю: +380 (XX) XXX-XX-XX'; }
      else if (f.type === 'checkbox') { if (!f.checked) msg = 'Потрібна ваша згода'; }
      else if (!f.value.trim()) msg = f.tagName === 'SELECT' ? 'Оберіть філію' : "Вкажіть, як до вас звертатися";
      else if (f.name === 'name' && f.value.trim().length < 2) msg = "Ім'я занадто коротке";
      setErr(f, msg);
      if (msg) { ok = false; if (!first) first = f; }
    });
    if (first) first.focus();
    return ok;
  };

  var branchPhone = function (key) {
    var b = (CFG.branches || {})[key];
    return b ? b : null;
  };

  var showSuccess = function (form, data) {
    var b = branchPhone(data.branch);
    var box = document.createElement('div');
    box.className = 'form-success';
    box.setAttribute('role', 'status');
    box.innerHTML = '<div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>' +
      '<h3>Дякуємо, ' + escapeHtml(data.name.split(' ')[0]) + '!</h3>' +
      '<p>Заявку прийнято. Адміністратор' + (b ? ' філії «' + escapeHtml(b.short) + '»' : '') + ' зателефонує вам найближчим часом і розповість про старт групи.</p>' +
      (b ? '<a class="btn btn--outline btn--sm" href="tel:' + b.tel + '">Не хочете чекати? ' + escapeHtml(b.phone) + '</a>' : '');
    form.hidden = true;
    var sub = form.parentNode.querySelector('.sub'); if (sub) sub.hidden = true;
    form.parentNode.insertBefore(box, form.nextSibling);
    box.tabIndex = -1; box.focus();
  };
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  var updatePriceHint = function (form) {
    var sel = form.querySelector('select[name="branch"]');
    var hint = form.querySelector('[data-price-hint]');
    if (!sel || !hint) return;
    var b = branchPhone(sel.value);
    var kpp = form.querySelector('input[name="transmission"]:checked');
    hint.classList.toggle('is-empty', !b);
    if (!b) { hint.textContent = 'оберіть філію'; return; }
    var isAuto = kpp && kpp.value === 'auto';
    hint.textContent = (isAuto ? b.totalAuto : b.totalManual) || b.totalManual;
  };

  $$('form[data-lead-form]').forEach(function (form) {
    form.noValidate = true;
    $$('input, select', form).forEach(function (f) {
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(f, ''); });
      f.addEventListener('change', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(f, ''); updatePriceHint(form); });
    });
    updatePriceHint(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return; // honeypot
      if (!validate(form)) return;
      var fd = new FormData(form);
      var data = {};
      fd.forEach(function (v, k) { data[k] = v; });
      var b = branchPhone(data.branch);
      data.branchName = b ? b.title : '';
      data.page = location.pathname;
      data.sentAt = new Date().toISOString();
      try { var u = new URLSearchParams(location.search); ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) { if (u.get(k)) data[k] = u.get(k); }); } catch (err) {}
      var btn = form.querySelector('[type="submit"]');
      btn.classList.add('is-loading');
      var done = function () {
        btn.classList.remove('is-loading');
        showSuccess(form, data);
        if (window.dataLayer) window.dataLayer.push({ event: 'lead_submit', form: data.source || 'form', branch: data.branch });
        if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
      };
      var fail = function () {
        btn.classList.remove('is-loading');
        var e2 = form.querySelector('.form-error');
        if (e2) e2.textContent = 'Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам' + (b ? ': ' + b.phone : '') + '.';
      };
      if (CFG.formEndpoint) {
        fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(fail);
      } else {
        // Ендпоінт не налаштовано: зберігаємо локально, щоб не загубити, і показуємо підтвердження.
        try { var q = JSON.parse(localStorage.getItem('acs_leads') || '[]'); q.push(data); localStorage.setItem('acs_leads', JSON.stringify(q)); } catch (err) {}
        if (window.console) console.info('[Авто Сіті] Заявка (налаштуйте ACS.formEndpoint у assets/js/config.js):', data);
        setTimeout(done, 450);
      }
    });
  });

  /* ---------- Модальне вікно заявки ---------- */
  var modal = $('#lead-modal');
  if (modal) {
    var mForm = $('form', modal);
    var mTitle = $('[data-modal-title]', modal);
    var defaultTitle = mTitle ? mTitle.textContent : '';
    var resetModal = function () {
      var s = $('.form-success', modal); if (s) s.parentNode.removeChild(s);
      var sub = $('.sub', modal); if (sub) sub.hidden = false;
      mForm.hidden = false;
    };
    $$('[data-lead]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        if (typeof modal.showModal !== 'function') return; // fallback: посилання веде на #zapys
        e.preventDefault();
        resetModal();
        if (mTitle) mTitle.textContent = btn.dataset.title || defaultTitle;
        var src = mForm.querySelector('input[name="source"]'); if (src) src.value = btn.dataset.lead || 'modal';
        var sel = mForm.querySelector('select[name="branch"]');
        if (sel && btn.dataset.branch) sel.value = btn.dataset.branch;
        var svc = mForm.querySelector('input[name="service"]'); if (svc) svc.value = btn.dataset.service || 'Навчання категорії B';
        var isCourse = !btn.dataset.service;
        $$('.segmented-wrap, .price-hint', mForm).forEach(function (el) { el.hidden = !isCourse; });
        updatePriceHint(mForm);
        modal.showModal();
        setMenu(false);
        setTimeout(function () { var n = mForm.querySelector('input[name="name"]'); if (n) n.focus(); }, 60);
      });
    });
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', function () { modal.close(); }); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  }

  /* ---------- Кнопка «до форми» в hero (мобільний) ---------- */
  $$('[data-scroll-form]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var f = document.querySelector(a.getAttribute('href')); if (!f) return;
      e.preventDefault();
      f.closest('.lead-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { var n = f.querySelector('input[name="name"]'); if (n) n.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- Рік у підвалі ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
