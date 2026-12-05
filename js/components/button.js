import { h } from '../utils/dom.js';
import { t } from '../i18n.js';

/* variant: primary | outline | ghost */
export function Button({ labelKey, variant = 'primary', type = 'button', onClick, disabled = false }) {
  return h('button', { class: `btn btn-${variant}`, type, disabled, 'data-i18n': labelKey, onClick }, t(labelKey));
}

export function setLoading(button, loading) {
  button.classList.toggle('is-loading', loading);
  button.disabled = loading;
  if (loading) button.setAttribute('aria-busy', 'true'); else button.removeAttribute('aria-busy');
}
