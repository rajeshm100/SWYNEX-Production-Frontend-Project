import { h } from '../utils/dom.js';
import { t, tf } from '../i18n.js';
import { Field } from '../components/field.js';
import { Button, setLoading } from '../components/button.js';
import { ResultPanel } from '../components/feedback.js';
import { RecentSearches } from '../components/recent.js';
import { lookupPin } from '../api/pincode.js';
import { latestRequest } from '../api/apiClient.js';
import { isAborted } from '../api/errors.js';
import { validatePin, digitsOnly } from '../utils/validators.js';

export function initPincode(section) {
  section.querySelector('.placeholder')?.remove();
  const latest = latestRequest();
  const panel = ResultPanel();
  let view = null; // re-rendered when the language changes

  const field = Field({
    id: 'pin-input', labelKey: 'field.pin.label', hintKey: 'field.pin.hint',
    inputMode: 'numeric', maxLength: 6, transform: digitsOnly,
  });
  const button = Button({ labelKey: 'btn.search', type: 'submit' });
  const form = h('form', { class: 'search-form', novalidate: true, onSubmit: (e) => { e.preventDefault(); search(); } },
    field.el, button);
  const recent = RecentSearches({
    key: 'recent-pin',
    onSelect: (item) => { field.input.value = item.value; field.clearError(); search(); },
    onClear: () => field.focus(),
  });
  section.append(form, recent.el, panel.el);

  async function search() {
    const errorKey = validatePin(field.value);
    if (errorKey) { view = null; panel.clear(); field.setError(errorKey); field.focus(); return; }
    const pin = field.value.trim();
    const signal = latest.next();
    view = null;
    setLoading(button, true);
    panel.showLoading(4);
    try {
      const offices = await lookupPin(pin, { signal });
      recent.add({ value: pin, label: `${pin} – ${offices[0].district}` });
      view = () => renderOffices(pin, offices);
      panel.showContent(view());
    } catch (err) {
      if (isAborted(err)) return;
      panel.showError(err, search);
    } finally {
      if (!signal.aborted) setLoading(button, false);
    }
  }

  document.addEventListener('langchange', () => { if (view) panel.showContent(view()); });
}

function renderOffices(pin, offices) {
  const { district, state } = offices[0];
  const summaryKey = offices.length === 1 ? 'pin.summary.one' : 'pin.summary.many';
  return h('div', { class: 'result' },
    h('p', { class: 'result-summary' }, tf(summaryKey, { n: offices.length, pin, district, state })),
    h('ul', { class: 'po-list', tabindex: '0', 'aria-label': t('pin.listLabel') },
      offices.map((po) => h('li', { class: 'po' },
        h('strong', {}, po.name),
        h('span', { class: 'badge' }, po.branchType),
        h('span', { class: `badge ${po.delivers ? 'badge-ok' : 'badge-warn'}` }, t(po.delivers ? 'pin.delivery' : 'pin.nodelivery'))))));
}
