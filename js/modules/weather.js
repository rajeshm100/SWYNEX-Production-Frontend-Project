import { h } from '../utils/dom.js';
import { t, getLang } from '../i18n.js';
import { Field } from '../components/field.js';
import { Button, setLoading } from '../components/button.js';
import { ResultPanel } from '../components/feedback.js';
import { DetailList } from '../components/details.js';
import { RecentSearches } from '../components/recent.js';
import { searchCities, getForecast, isPlace } from '../api/weather.js';
import { latestRequest } from '../api/apiClient.js';
import { isAborted } from '../api/errors.js';
import { validateCity } from '../utils/validators.js';
import { describeWeather } from '../utils/weatherCodes.js';
import { formatDateIN } from '../utils/formatters.js';

const num = (v, unit = '') => (Number.isFinite(v) ? `${Math.round(v)}${unit}` : '–');

export function initWeather(section) {
  section.querySelector('.placeholder')?.remove();
  const latest = latestRequest();
  const panel = ResultPanel();
  let view = null; // re-rendered when the language changes

  const field = Field({ id: 'city-input', labelKey: 'field.city.label', hintKey: 'field.city.hint', maxLength: 60 });
  const button = Button({ labelKey: 'btn.search', type: 'submit' });
  const form = h('form', { class: 'search-form', novalidate: true, onSubmit: (e) => { e.preventDefault(); search(); } },
    field.el, button);

  const recent = RecentSearches({
    key: 'recent-weather',
    onSelect: (item) => {
      field.input.value = item.value;
      field.clearError();
      if (isPlace(item.data)) pick(item.data, []); else search();
    },
    onClear: () => field.focus(),
  });
  section.append(form, recent.el, panel.el);

  /* Runs one lookup with loading state, error handling and stale-response protection */
  async function run(task, retry) {
    const signal = latest.next();
    view = null;
    setLoading(button, true);
    panel.showLoading(5);
    try {
      await task(signal);
    } catch (err) {
      if (isAborted(err)) return;
      panel.showError(err, retry);
    } finally {
      if (!signal.aborted) setLoading(button, false);
    }
  }

  function search() {
    const errorKey = validateCity(field.value);
    if (errorKey) { view = null; panel.clear(); field.setError(errorKey); field.focus(); return; }
    const query = field.value.trim();
    run(async (signal) => {
      const places = await searchCities(query, { signal, lang: getLang() });
      await present(places[0], places.slice(1), signal);
    }, search);
  }

  const pick = (place, others) => run((signal) => present(place, others, signal), () => pick(place, others));

  async function present(place, others, signal) {
    const forecast = await getForecast(place, { signal });
    recent.add({ value: place.name, label: place.label, data: place });
    const all = [place, ...others];
    view = () => renderWeather(place, forecast, others, (p) => pick(p, all.filter((x) => x !== p)));
    panel.showContent(view());
  }

  document.addEventListener('langchange', () => { if (view) panel.showContent(view()); });
}

function renderWeather(place, f, alternatives, onPick) {
  const now = describeWeather(f.current.code);
  return h('div', { class: 'result' },
    h('h3', { class: 'result-title' }, place.label),
    h('div', { class: 'wx-now' },
      h('span', { class: 'wx-temp' }, num(f.current.temp, '°C')),
      h('span', { class: 'wx-desc' }, h('span', { 'aria-hidden': 'true' }, now.icon), ' ', t(now.key))),
    DetailList([
      ['wx.feels', num(f.current.feels, '°C')],
      ['wx.humidity', num(f.current.humidity, '%')],
      ['wx.wind', num(f.current.wind, ' km/h')],
    ]),
    h('ul', { class: 'forecast', 'aria-label': t('wx.forecast') },
      f.days.map((d, i) => {
        const w = describeWeather(d.code);
        const label = i === 0 ? t('wx.today')
          : formatDateIN(new Date(`${d.date}T12:00:00`), { weekday: 'short', day: 'numeric', month: 'short' });
        return h('li', { class: 'fc-day' },
          h('div', { class: 'fc-main' },
            h('strong', {}, label),
            h('span', {}, h('span', { 'aria-hidden': 'true' }, w.icon), ' ', t(w.key))),
          h('div', { class: 'fc-side' },
            h('strong', {}, `${num(d.max)}° / ${num(d.min)}°`),
            h('span', { class: 'muted small' }, `${t('wx.rain')} ${num(d.rain, '%')}`)));
      })),
    alternatives.length
      ? h('div', {},
          h('p', { class: 'muted small' }, t('wx.others')),
          h('ul', { class: 'chips' },
            alternatives.map((p) => h('li', {}, h('button', { class: 'chip', type: 'button', onClick: () => onPick(p) }, p.label)))))
      : null);
}
