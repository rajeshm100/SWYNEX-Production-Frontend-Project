import { getLang, setLang, t } from '../i18n.js';

export function initLangToggle(button) {
  const sync = () => {
    button.textContent = t('lang.other');
    button.setAttribute('aria-label', t('aria.lang'));
    button.setAttribute('lang', getLang() === 'en' ? 'hi' : 'en');
  };

  button.addEventListener('click', () => setLang(getLang() === 'en' ? 'hi' : 'en'));
  document.addEventListener('langchange', sync);
  sync();
}
