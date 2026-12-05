import { storage } from './utils/storage.js';

const dictionary = {
  en: {
    skip: 'Skip to content',
    'nav.pin': 'PIN code', 'nav.ifsc': 'IFSC', 'nav.weather': 'Weather', 'nav.currency': 'Currency',
    'hero.title': 'Everyday tools for everyday India',
    'hero.sub': 'Find a PIN code, check a bank branch, see the weather in your city or convert rupees. No sign-up needed.',
    'pin.title': 'PIN code finder',
    'pin.desc': 'Enter a 6-digit PIN code to see its post offices, district and state.',
    'ifsc.title': 'IFSC lookup',
    'ifsc.desc': 'Enter an 11-character IFSC to see the bank, branch and supported payment modes.',
    'weather.title': 'Weather',
    'weather.desc': "Search an Indian city for today's weather and a 5-day forecast.",
    'currency.title': 'Currency converter',
    'currency.desc': 'Convert rupees to other currencies using the latest daily rates.',
    soon: 'This tool is coming in the next stage.',
    'footer.credits': 'Data from India Post (api.postalpincode.in), Razorpay IFSC, Open-Meteo and ExchangeRate-API.',
    'aria.menuOpen': 'Open menu', 'aria.menuClose': 'Close menu',
    'aria.toDark': 'Switch to dark theme', 'aria.toLight': 'Switch to light theme',
    'aria.lang': 'Switch language',
    'lang.other': 'हिन्दी',
  },
  hi: {
    skip: 'सीधे सामग्री पर जाएँ',
    'nav.pin': 'पिन कोड', 'nav.ifsc': 'IFSC', 'nav.weather': 'मौसम', 'nav.currency': 'मुद्रा',
    'hero.title': 'रोज़मर्रा के काम के लिए ज़रूरी टूल',
    'hero.sub': 'पिन कोड खोजें, बैंक शाखा देखें, अपने शहर का मौसम जानें या रुपये बदलें। साइन-अप की ज़रूरत नहीं।',
    'pin.title': 'पिन कोड खोजें',
    'pin.desc': '6 अंकों का पिन कोड डालें और उसके डाकघर, ज़िला और राज्य देखें।',
    'ifsc.title': 'IFSC खोजें',
    'ifsc.desc': '11 अक्षरों का IFSC डालें और बैंक, शाखा और भुगतान के तरीके देखें।',
    'weather.title': 'मौसम',
    'weather.desc': 'किसी भारतीय शहर को खोजें और आज का मौसम व 5 दिन का पूर्वानुमान देखें।',
    'currency.title': 'मुद्रा बदलें',
    'currency.desc': 'ताज़ा दैनिक दरों से रुपये को दूसरी मुद्राओं में बदलें।',
    soon: 'यह टूल अगले चरण में आएगा।',
    'footer.credits': 'डेटा: इंडिया पोस्ट (api.postalpincode.in), Razorpay IFSC, Open-Meteo और ExchangeRate-API।',
    'aria.menuOpen': 'मेन्यू खोलें', 'aria.menuClose': 'मेन्यू बंद करें',
    'aria.toDark': 'डार्क थीम चुनें', 'aria.toLight': 'लाइट थीम चुनें',
    'aria.lang': 'भाषा बदलें',
    'lang.other': 'English',
  },
};

let current = storage.get('lang', 'en');
if (!dictionary[current]) current = 'en';

export const getLang = () => current;
export const t = (key) => dictionary[current][key] ?? dictionary.en[key] ?? key;

export function setLang(lang) {
  if (!dictionary[lang]) return;
  current = lang;
  storage.set('lang', lang);
  applyTranslations();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function applyTranslations(root = document) {
  document.documentElement.lang = current;
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
}
