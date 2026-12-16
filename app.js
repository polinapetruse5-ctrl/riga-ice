
(() => {
  const supportedLanguages = ['lv', 'en'];
  let currentLanguage = 'lv';

  const header = document.querySelector('header');

  function createLanguageSwitch() {
    if (!header || document.querySelector('.language-switch')) return;

    const switcher = document.createElement('div');
    switcher.className = 'language-switch';

    switcher.style.cssText = `
      display:flex;
      align-items:center;
      gap:8px;
      font-family:Arial,sans-serif;
      font-size:11px;
      letter-spacing:2px;
    `;

    supportedLanguages.forEach(language => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = language.toUpperCase();
      button.dataset.language = language;

      button.style.cssText = `
        border:1px solid rgba(220,235,245,.25);
        background:transparent;
        color:#a9c8dc;
        padding:9px 12px;
        cursor:pointer;
        font:inherit;
        letter-spacing:inherit;
      `;

      button.addEventListener('click', () => {
        setLanguage(language);
      });

      switcher.appendChild(button);
    });

    header.appendChild(switcher);
  }

  function setLanguage(language) {
    if (!supportedLanguages.includes(language)) return;

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-lv][data-en]').forEach(element => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll('[data-lv-placeholder][data-en-placeholder]').forEach(element => {
      element.placeholder =
        element.dataset[`${language}Placeholder`];
    });

    document.querySelectorAll('.language-switch button').forEach(button => {
      const active = button.dataset.language === language;

      button.style.background = active ? '#a9c8dc' : 'transparent';
      button.style.color = active ? '#101419' : '#a9c8dc';
    });

    try {
      localStorage.setItem('ria-language', language);
    } catch (error) {
      // Language switching still works without local storage.
    }
  }

  function init() {
    createLanguageSwitch();

    let savedLanguage = 'lv';

    try {
      savedLanguage = localStorage.getItem('ria-language') || 'lv';
    } catch (error) {
      // Use Latvian as the default language.
    }

    setLanguage(savedLanguage);

    document.querySelectorAll('[data-year]').forEach(element => {
      element.textContent = new Date().getFullYear();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
