import { h } from '../utils/dom.js';
import { t, tf, getLang } from '../i18n.js';
import { Field } from '../components/field.js';
import { ResultPanel } from '../components/feedback.js';
import { getRates } from '../api/currency.js';
import { latestRequest } from '../api/apiClient.js';
import { isAborted } from '../api/errors.js';
import { formatLakhCrore, formatDateIN } from '../utils/formatters.js';

const CODES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'SAR', 'QAR', 'SGD', 'AUD', 'CAD', 'JPY', 'CNY', 'NPR', 'LKR', 'BDT'];

/* digits and at most one dot */
const numeric = (v) => {
  const c = v.replace(/[^\d.]/g, '');
  const i = c.indexOf('.');
  return i < 0 ? c : c.slice(0, i + 1) + c.slice(i + 1).replace(/\./g, '');
};
const money = (n, cur) =>
  new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en', { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(n);
const currencyName = (code) => {
  try { return new Intl.DisplayNames(getLang() === 'hi' ? 'hi' : 'en', { type: 'currency' }).of(code); }
  catch { return code; }
};

export function initCurrency(section) {
  section.querySelector('.placeholder')?.remove();
  const latest = latestRequest();
  const status = ResultPanel(); // shows rate loading / error
  const body = h('div');
  section.append(status.el, body);

  const state = { amount: '1000', from: 'INR', to: 'USD' };
  let data = null;

  async function load() {
    const signal = latest.next();
    data = null;
    body.replaceChildren();
    status.showLoading(3);
    try {
      data = await getRates({ signal });
      status.clear();
      render();
    } catch (err) {
      if (isAborted(err)) return;
      status.showError(err, load);
    }
  }

  function render() {
    const codes = CODES.filter((c) => c in data.rates);

    const amount = Field({
      id: 'cur-amount', labelKey: 'cur.amount', inputMode: 'decimal', maxLength: 15, transform: numeric,
      onInput: (v) => { state.amount = v; update(); },
    });
    amount.input.value = state.amount;
    amount.el.classList.add('convert-amount');

    const makeSelect = (id, labelKey, key) => {
      const select = h('select', { id },
        codes.map((c) => h('option', { value: c, selected: c === state[key] }, `${c} – ${currencyName(c)}`)));
      select.addEventListener('change', () => { state[key] = select.value; update(); });
      const el = h('div', { class: 'field' }, h('label', { for: id, 'data-i18n': labelKey }, t(labelKey)), select);
      return { select, el };
    };
    const from = makeSelect('cur-from', 'cur.from', 'from');
    const to = makeSelect('cur-to', 'cur.to', 'to');
    const swap = h('button', {
      class: 'btn btn-ghost swap', type: 'button', 'aria-label': t('cur.swap'),
      onClick: () => {
        [state.from, state.to] = [state.to, state.from];
        from.select.value = state.from;
        to.select.value = state.to;
        update();
      },
    }, '⇄');

    const out = h('div', { class: 'convert-out', 'aria-live': 'polite' });

    function update() {
      const n = Number(state.amount);
      if (state.amount === '' || !Number.isFinite(n)) {
        out.replaceChildren(h('p', { class: 'muted' }, t('cur.empty')));
        return;
      }
      if (n > 1e12) { amount.setError('err.amount'); out.replaceChildren(); return; }
      const rate = data.rates[state.to] / data.rates[state.from];
      const result = n * rate;
      const words = state.to === 'INR' ? formatLakhCrore(result) : state.from === 'INR' ? formatLakhCrore(n) : null;
      out.replaceChildren(
        h('p', { class: 'convert-from' }, `${money(n, state.from)} =`),
        h('p', { class: 'convert-to' }, money(result, state.to)),
        ...(words ? [h('p', { class: 'muted' }, `≈ ₹${words}`)] : []),
        h('p', { class: 'muted' }, tf('cur.rate', {
          from: state.from, to: state.to,
          rate: new Intl.NumberFormat('en', { maximumSignificantDigits: 4 }).format(rate),
        })));
    }

    body.replaceChildren(
      h('div', { class: 'convert-grid' }, amount.el, from.el, swap, to.el),
      out,
      h('p', { class: 'muted small' }, tf('cur.updated', { date: formatDateIN(new Date(data.updated * 1000)) })),
      ...(data.stale ? [h('p', { class: 'note-warn' }, t('cur.stale'))] : []));
    update();
  }

  document.addEventListener('langchange', () => { if (data) render(); });
  load();
}
