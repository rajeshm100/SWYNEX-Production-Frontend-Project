import { storage } from '../utils/storage.js';
import { t } from '../i18n.js';

export function initThemeToggle(button) {
  const root = document.documentElement;

  const sync = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    button.setAttribute('aria-label', dark ? t('aria.toLight') : t('aria.toDark'));
    button.setAttribute('aria-pressed', String(dark));
  };

  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    storage.set('theme', next);
    sync();
  });

  document.addEventListener('langchange', sync);
  sync();
}
