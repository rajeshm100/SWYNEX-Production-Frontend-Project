import { h } from '../utils/dom.js';

/* message must already be translated. Announced politely via the #toast-region live region. */
export function showToast(message, { type = 'info', duration = 4000 } = {}) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = h('div', { class: `toast${type === 'error' ? ' is-error' : ''}` }, message);
  region.append(el);
  setTimeout(() => el.remove(), duration);
}
