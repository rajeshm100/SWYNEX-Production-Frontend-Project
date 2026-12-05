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
    'err.offline.title': "You're offline", 'err.offline.hint': 'Check your internet connection and try again.',
    'err.timeout.title': 'The request took too long', 'err.timeout.hint': 'The service is slow right now. Try again in a moment.',
    'err.server.title': 'The service is having trouble', 'err.server.hint': 'This is a problem on their side. Try again shortly.',
    'err.notfound.title': 'No results found', 'err.notfound.hint': 'Check what you typed and try again.',
    'err.parse.title': 'We got an unexpected reply', 'err.parse.hint': "The service sent data we can't read. Try again later.",
    'err.network.title': "Couldn't reach the service", 'err.network.hint': 'Check your connection, then try again.',
    'err.generic.title': 'Something went wrong', 'err.generic.hint': 'Try again.',
    'err.pin': "Enter a 6-digit PIN code that doesn't start with 0.",
    'err.ifsc': 'Enter 11 characters: 4 letters, a zero, then 6 letters or digits.',
    'err.required': 'This field is required.',
    'btn.retry': 'Try again', 'btn.close': 'Close', 'btn.confirm': 'Confirm', 'btn.cancel': 'Cancel',
    'empty.title': 'Nothing here yet', loading: 'Loading…',
    'unit.lakh': 'lakh', 'unit.crore': 'crore',
    'field.pin.label': 'PIN code', 'field.pin.hint': '6 digits, for example 110001',
    'recent.clear.title': 'Clear recent searches?', 'recent.clear.msg': 'This removes the searches saved on this device.', 'recent.clear.confirm': 'Clear',
    'btn.search': 'Search', 'btn.copy': 'Copy', copied: 'Copied to clipboard',
    copyfail: "Couldn't copy. Select the text and copy it yourself.", yes: 'yes', no: 'no',
    'pin.summary.one': '1 post office for PIN {pin} in {district}, {state}',
    'pin.summary.many': '{n} post offices for PIN {pin} in {district}, {state}',
    'pin.delivery': 'Delivery office', 'pin.nodelivery': 'No delivery', 'pin.listLabel': 'Post offices for this PIN code',
    'field.ifsc.label': 'IFSC', 'field.ifsc.hint': '11 characters, for example HDFC0000001',
    'ifsc.modes': 'Payment modes', 'ifsc.address': 'Address', 'ifsc.city': 'City', 'ifsc.district': 'District',
    'ifsc.state': 'State', 'ifsc.micr': 'MICR', 'ifsc.swift': 'SWIFT', 'ifsc.contact': 'Phone',
    'cur.amount': 'Amount', 'cur.from': 'From', 'cur.to': 'To', 'cur.swap': 'Swap currencies',
    'cur.rate': '1 {from} = {rate} {to}', 'cur.updated': 'Rates updated {date}',
    'cur.stale': "Couldn't refresh the rates, so these saved rates may be out of date.",
    'cur.empty': 'Enter an amount to convert.', 'err.amount': 'Enter an amount below 1 trillion.',
    'field.city.label': 'City', 'field.city.hint': 'For example Pune or Jaipur',
    'err.city': 'Enter a city name using letters only, at least 2 characters.',
    'wx.today': 'Today', 'wx.feels': 'Feels like', 'wx.humidity': 'Humidity', 'wx.wind': 'Wind',
    'wx.forecast': '5-day forecast', 'wx.rain': 'Rain', 'wx.others': 'Not the right place? Try another match:',
    'wc.clear': 'Clear sky', 'wc.partly': 'Partly cloudy', 'wc.cloudy': 'Cloudy', 'wc.fog': 'Fog',
    'wc.drizzle': 'Drizzle', 'wc.rain': 'Rain', 'wc.snow': 'Snow', 'wc.showers': 'Rain showers',
    'wc.snowshowers': 'Snow showers', 'wc.storm': 'Thunderstorm', 'wc.unknown': 'Unknown',
    'recent.title': 'Recent searches', 'btn.clear': 'Clear list',
    'net.offline': "You're offline. Searches will work again when you reconnect.", 'net.online': "You're back online.",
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
    'err.offline.title': 'आप ऑफ़लाइन हैं', 'err.offline.hint': 'इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।',
    'err.timeout.title': 'अनुरोध में बहुत समय लगा', 'err.timeout.hint': 'सेवा अभी धीमी है। थोड़ी देर बाद फिर कोशिश करें।',
    'err.server.title': 'सेवा में समस्या है', 'err.server.hint': 'यह उनकी तरफ़ की समस्या है। थोड़ी देर बाद फिर कोशिश करें।',
    'err.notfound.title': 'कोई नतीजा नहीं मिला', 'err.notfound.hint': 'जो आपने लिखा उसे जाँचें और फिर कोशिश करें।',
    'err.parse.title': 'अप्रत्याशित जवाब मिला', 'err.parse.hint': 'सेवा ने ऐसा डेटा भेजा जिसे हम पढ़ नहीं सके। बाद में कोशिश करें।',
    'err.network.title': 'सेवा तक नहीं पहुँच सके', 'err.network.hint': 'कनेक्शन जाँचें और फिर कोशिश करें।',
    'err.generic.title': 'कुछ गड़बड़ हो गई', 'err.generic.hint': 'फिर कोशिश करें।',
    'err.pin': 'ऐसा 6 अंकों का पिन कोड डालें जो 0 से शुरू न हो।',
    'err.ifsc': '11 अक्षर डालें: पहले 4 अक्षर, फिर 0, फिर 6 अक्षर या अंक।',
    'err.required': 'यह जानकारी ज़रूरी है।',
    'btn.retry': 'फिर कोशिश करें', 'btn.close': 'बंद करें', 'btn.confirm': 'पक्का करें', 'btn.cancel': 'रद्द करें',
    'empty.title': 'अभी कुछ नहीं है', loading: 'लोड हो रहा है…',
    'unit.lakh': 'लाख', 'unit.crore': 'करोड़',
    'field.pin.label': 'पिन कोड', 'field.pin.hint': '6 अंक, जैसे 110001',
    'recent.clear.title': 'हाल की खोजें हटाएँ?', 'recent.clear.msg': 'इससे इस डिवाइस पर सहेजी गई खोजें हट जाएँगी।', 'recent.clear.confirm': 'हटाएँ',
    'btn.search': 'खोजें', 'btn.copy': 'कॉपी करें', copied: 'कॉपी हो गया',
    copyfail: 'कॉपी नहीं हो सका। टेक्स्ट चुनकर खुद कॉपी करें।', yes: 'हाँ', no: 'नहीं',
    'pin.summary.one': '1 डाकघर, पिन {pin}, {district}, {state}',
    'pin.summary.many': '{n} डाकघर, पिन {pin}, {district}, {state}',
    'pin.delivery': 'डिलीवरी वाला डाकघर', 'pin.nodelivery': 'डिलीवरी नहीं', 'pin.listLabel': 'इस पिन कोड के डाकघर',
    'field.ifsc.label': 'IFSC', 'field.ifsc.hint': '11 अक्षर, जैसे HDFC0000001',
    'ifsc.modes': 'भुगतान के तरीके', 'ifsc.address': 'पता', 'ifsc.city': 'शहर', 'ifsc.district': 'ज़िला',
    'ifsc.state': 'राज्य', 'ifsc.micr': 'MICR', 'ifsc.swift': 'SWIFT', 'ifsc.contact': 'फ़ोन',
    'cur.amount': 'राशि', 'cur.from': 'से', 'cur.to': 'में', 'cur.swap': 'मुद्राएँ अदला-बदली करें',
    'cur.rate': '1 {from} = {rate} {to}', 'cur.updated': 'दरें अपडेट हुईं: {date}',
    'cur.stale': 'दरें ताज़ा नहीं हो सकीं, इसलिए ये सहेजी हुई दरें पुरानी हो सकती हैं।',
    'cur.empty': 'बदलने के लिए राशि डालें।', 'err.amount': 'एक ट्रिलियन से कम राशि डालें।',
    'field.city.label': 'शहर', 'field.city.hint': 'जैसे Pune या Jaipur',
    'err.city': 'शहर का नाम डालें, केवल अक्षर, कम से कम 2।',
    'wx.today': 'आज', 'wx.feels': 'महसूस होता है', 'wx.humidity': 'नमी', 'wx.wind': 'हवा',
    'wx.forecast': '5 दिन का पूर्वानुमान', 'wx.rain': 'बारिश', 'wx.others': 'यह सही जगह नहीं है? दूसरा विकल्प चुनें:',
    'wc.clear': 'साफ़ आसमान', 'wc.partly': 'आंशिक बादल', 'wc.cloudy': 'बादल छाए', 'wc.fog': 'कोहरा',
    'wc.drizzle': 'हल्की बूँदाबाँदी', 'wc.rain': 'बारिश', 'wc.snow': 'बर्फ़बारी', 'wc.showers': 'बारिश की बौछारें',
    'wc.snowshowers': 'बर्फ़ की बौछारें', 'wc.storm': 'आंधी-तूफ़ान', 'wc.unknown': 'अज्ञात',
    'recent.title': 'हाल की खोजें', 'btn.clear': 'सूची हटाएँ',
    'net.offline': 'आप ऑफ़लाइन हैं। इंटरनेट लौटने पर खोज फिर से काम करेगी।', 'net.online': 'आप फिर से ऑनलाइन हैं।',
    'lang.other': 'English',
  },
};

let current = storage.get('lang', 'en');
if (!dictionary[current]) current = 'en';

export const getLang = () => current;
export const t = (key) => dictionary[current][key] ?? dictionary.en[key] ?? key;
/* Translate with {placeholders}: tf('cur.rate', { from: 'USD' }) */
export const tf = (key, vars = {}) => t(key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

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
