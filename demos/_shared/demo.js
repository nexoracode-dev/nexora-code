/* NEXORA CODE — Shared Demo Interactions (bilingual) */
(function () {
  'use strict';
  const html = document.documentElement;
  const btn = document.getElementById('demoLang');
  let lang = localStorage.getItem('nexora_lang') || localStorage.getItem('nexora_demo_lang') || (html.lang === 'ar' ? 'ar' : 'en');

  function applyLang(next) {
    lang = next;
    localStorage.setItem('nexora_demo_lang', lang);
    localStorage.setItem('nexora_lang', lang);
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.querySelectorAll(`[data-${lang}]`).forEach((el) => {
      if (el.hasAttribute(`data-${lang}`)) el.textContent = el.getAttribute(`data-${lang}`);
    });
    document.querySelectorAll(`[data-html-${lang}]`).forEach((el) => {
      el.innerHTML = el.getAttribute(`data-html-${lang}`);
    });
    document.querySelectorAll(`[data-${lang}-ph]`).forEach((el) => el.setAttribute('placeholder', el.getAttribute(`data-${lang}-ph`)));
    const title = document.querySelector('[data-demo-title]');
    if (title) document.title = title.getAttribute(`data-demo-title-${lang}`);
    if (typeof window.nexoraOnLangChange === 'function') window.nexoraOnLangChange(lang);
  }

  if (btn) btn.addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
  applyLang(lang);

  window.nexora = {
    get lang() { return lang; },
    setStatus(msg, isError) {
      const el = document.getElementById('formStatus');
      if (el) { el.textContent = msg; el.classList.toggle('error', !!isError); }
    },
    required(values, labels) {
      for (let i = 0; i < values.length; i++) if (!values[i]) return labels[i];
      return '';
    }
  };
})();
