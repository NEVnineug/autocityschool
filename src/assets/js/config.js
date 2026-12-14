/*
 * Налаштування форм заявок.
 * formEndpoint — URL, який приймає POST із JSON заявки (CRM, Google Apps Script, Formspree, власний бекенд тощо).
 * Поля: name, phone, branch, branchName, transmission, service, source, page, sentAt, utm_*.
 * Поки ендпоінт порожній, заявки зберігаються лише в браузері відвідувача (localStorage) — ПІДКЛЮЧІТЬ ендпоінт перед запуском.
 */
window.ACS = Object.assign(window.ACS || {}, {
  formEndpoint: ''
});
