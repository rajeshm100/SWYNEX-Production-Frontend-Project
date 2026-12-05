import { applyTranslations, t } from './i18n.js';
import { showToast } from './components/toast.js';
import { initNavbar } from './components/navbar.js';
import { initThemeToggle } from './components/themeToggle.js';
import { initLangToggle } from './components/langToggle.js';
import { initPincode } from './modules/pincode.js';
import { initIfsc } from './modules/ifsc.js';
import { initCurrency } from './modules/currency.js';
import { initWeather } from './modules/weather.js';

applyTranslations();

initNavbar({
  toggle: document.getElementById('menu-toggle'),
  nav: document.getElementById('site-nav'),
});
initThemeToggle(document.getElementById('theme-toggle'));
initLangToggle(document.getElementById('lang-toggle'));

initPincode(document.getElementById('pincode'));
initIfsc(document.getElementById('ifsc'));
initCurrency(document.getElementById('currency'));
initWeather(document.getElementById('weather'));

/* Tell people when the connection drops or returns */
window.addEventListener('offline', () => showToast(t('net.offline'), { type: 'error', duration: 6000 }));
window.addEventListener('online', () => showToast(t('net.online')));
