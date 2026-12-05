import { applyTranslations } from './i18n.js';
import { initNavbar } from './components/navbar.js';
import { initThemeToggle } from './components/themeToggle.js';
import { initLangToggle } from './components/langToggle.js';

applyTranslations();

initNavbar({
  toggle: document.getElementById('menu-toggle'),
  nav: document.getElementById('site-nav'),
});
initThemeToggle(document.getElementById('theme-toggle'));
initLangToggle(document.getElementById('lang-toggle'));
