import { h } from '../utils/dom.js';
import { t } from '../i18n.js';

/*
 * Labelled input with validation state.
 * Texts are i18n keys so they re-translate when the language changes.
 */
export function Field({ id, labelKey, hintKey, type = 'text', inputMode, maxLength, placeholder, autocomplete = 'off', transform, onInput, onEnter }) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const input = h('input', {
    id, name: id, type, inputmode: inputMode, maxlength: maxLength, placeholder, autocomplete,
    spellcheck: 'false', autocapitalize: 'off',
    'aria-describedby': [hintKey && hintId, errorId].filter(Boolean).join(' '),
  });
  const error = h('p', { class: 'field-error', id: errorId, 'aria-live': 'polite' });
  const el = h('div', { class: 'field' },
    h('label', { for: id, 'data-i18n': labelKey }, t(labelKey)),
    hintKey ? h('p', { class: 'field-hint', id: hintId, 'data-i18n': hintKey }, t(hintKey)) : null,
    input,
    error);

  const field = {
    el, input,
    get value() { return input.value; },
    setError(key) {
      error.dataset.i18n = key;
      error.textContent = t(key);
      input.setAttribute('aria-invalid', 'true');
    },
    clearError() {
      delete error.dataset.i18n;
      error.textContent = '';
      input.removeAttribute('aria-invalid');
    },
    focus() { input.focus(); },
  };

  input.addEventListener('input', () => {
    if (transform) {
      const next = transform(input.value);
      if (next !== input.value) input.value = next;
    }
    if (error.textContent) field.clearError();
    onInput?.(input.value);
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') onEnter?.(input.value); });
  return field;
}
