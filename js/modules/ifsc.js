import { h } from '../utils/dom.js';
import { t } from '../i18n.js';
import { Field } from '../components/field.js';
import { Button, setLoading } from '../components/button.js';
import { ResultPanel } from '../components/feedback.js';
import { RecentSearches } from '../components/recent.js';
import { DetailList } from '../components/details.js';
import { lookupIfsc } from '../api/ifsc.js';
import { latestRequest } from '../api/apiClient.js';
import { isAborted } from '../api/errors.js';
import { validateIfsc, cleanIfsc } from '../utils/validators.js';
import { copyText } from '../utils/clipboard.js';

const MODES = [['upi', 'UPI'], ['neft', 'NEFT'], ['rtgs', 'RTGS'], ['imps', 'IMPS']];

export function initIfsc(section) {
  section.querySelector('.placeholder')?.remove();
  const latest = latestRequest();
  const panel = ResultPanel();
  let view = null;

  const field = Field({
    id: 'ifsc-input', labelKey: 'field.ifsc.label', hintKey: 'field.ifsc.hint',
    maxLength: 11, transform: cleanIfsc,
  });
  const button = Button({ labelKey: 'btn.search', type: 'submit' });
  const form = h('form', { class: 'search-form', novalidate: true, onSubmit: (e) => { e.preventDefault(); search(); } },
    field.el, button);
  const recent = RecentSearches({
    key: 'recent-ifsc',
    onSelect: (item) => { field.input.value = item.value; field.clearError(); search(); },
    onClear: () => field.focus(),
  });
  section.append(form, recent.el, panel.el);

  async function search() {
    const errorKey = validateIfsc(field.value);
    if (errorKey) { view = null; panel.clear(); field.setError(errorKey); field.focus(); return; }
    const code = field.value.trim().toUpperCase();
    const signal = latest.next();
    view = null;
    setLoading(button, true);
    panel.showLoading(4);
    try {
      const data = await lookupIfsc(code, { signal });
      recent.add({ value: data.ifsc, label: `${data.ifsc} – ${data.bank}` });
      view = () => renderBranch(data);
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

function renderBranch(d) {
  const phone = /^\+?[\d\s-]{6,20}$/.test(d.contact)
    ? h('a', { href: `tel:${d.contact.replace(/[\s-]/g, '')}` }, d.contact)
    : d.contact;
  return h('div', { class: 'result' },
    h('h3', { class: 'result-title' }, d.bank),
    d.branch ? h('p', { class: 'result-sub' }, d.branch) : null,
    h('div', { class: 'code-row' },
      h('code', {}, d.ifsc),
      h('button', { class: 'btn btn-outline', type: 'button', onClick: () => copyText(d.ifsc) }, t('btn.copy'))),
    h('ul', { class: 'modes', 'aria-label': t('ifsc.modes') },
      MODES.map(([key, label]) => h('li', { class: `badge ${d[key] ? 'badge-ok' : ''}` },
        label, ' ',
        h('span', { 'aria-hidden': 'true' }, d[key] ? '✓' : '✗'),
        h('span', { class: 'sr-only' }, t(d[key] ? 'yes' : 'no'))))),
    DetailList([
      ['ifsc.address', d.address], ['ifsc.city', d.city], ['ifsc.district', d.district], ['ifsc.state', d.state],
      ['ifsc.micr', d.micr], ['ifsc.swift', d.swift], ['ifsc.contact', phone],
    ]));
}
