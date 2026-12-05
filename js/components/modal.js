import { h } from '../utils/dom.js';
import { t } from '../i18n.js';

/* Confirm dialog on the native <dialog>: focus trapping, Escape and backdrop come built in. Resolves true/false. */
export function confirmDialog({ titleKey, messageKey, confirmKey = 'btn.confirm', cancelKey = 'btn.cancel' }) {
  return new Promise((resolve) => {
    const dialog = h('dialog', { class: 'modal', 'aria-labelledby': 'modal-title' },
      h('h2', { id: 'modal-title', 'data-i18n': titleKey }, t(titleKey)),
      h('p', { 'data-i18n': messageKey }, t(messageKey)),
      h('div', { class: 'modal-actions' },
        h('button', { class: 'btn btn-outline', type: 'button', 'data-i18n': cancelKey, onClick: () => dialog.close('cancel') }, t(cancelKey)),
        h('button', { class: 'btn btn-primary', type: 'button', autofocus: true, 'data-i18n': confirmKey, onClick: () => dialog.close('confirm') }, t(confirmKey))));
    dialog.addEventListener('close', () => { dialog.remove(); resolve(dialog.returnValue === 'confirm'); });
    document.body.append(dialog);
    dialog.showModal();
  });
}
