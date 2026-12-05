import { h } from '../utils/dom.js';
import { t } from '../i18n.js';
import { describeError } from '../api/errors.js';

export function Spinner() {
  return h('span', { class: 'spinner-wrap' },
    h('span', { class: 'spinner', 'aria-hidden': 'true' }),
    h('span', { class: 'sr-only', 'data-i18n': 'loading' }, t('loading')));
}

export function Skeleton(lines = 3) {
  return h('div', { class: 'skeleton' },
    Array.from({ length: lines }, () => h('div', { class: 'skeleton-line', 'aria-hidden': 'true' })),
    h('span', { class: 'sr-only', 'data-i18n': 'loading' }, t('loading')));
}

export function ErrorState({ error, onRetry }) {
  const d = describeError(error);
  return h('div', { class: 'state state-error' },
    h('h3', { 'data-i18n': d.titleKey }, t(d.titleKey)),
    h('p', { 'data-i18n': d.hintKey }, t(d.hintKey)),
    d.retryable && onRetry
      ? h('button', { class: 'btn btn-outline', type: 'button', 'data-i18n': 'btn.retry', onClick: onRetry }, t('btn.retry'))
      : null);
}

export function EmptyState({ titleKey = 'empty.title', hintKey } = {}) {
  return h('div', { class: 'state state-empty' },
    h('h3', { 'data-i18n': titleKey }, t(titleKey)),
    hintKey ? h('p', { 'data-i18n': hintKey }, t(hintKey)) : null);
}

/*
 * One place for every module's results area. It is a polite live region, so
 * screen readers announce loading, errors and results as they change.
 */
export function ResultPanel() {
  const el = h('div', { class: 'result-panel', 'aria-live': 'polite', 'aria-busy': 'false' });
  const show = (node, busy = false) => {
    el.setAttribute('aria-busy', String(busy));
    el.replaceChildren(node);
  };
  return {
    el,
    clear() { el.setAttribute('aria-busy', 'false'); el.replaceChildren(); },
    showLoading(lines = 3) { show(Skeleton(lines), true); },
    showError(error, onRetry) { show(ErrorState({ error, onRetry })); },
    showEmpty(options) { show(EmptyState(options)); },
    showContent(node) { show(node); },
  };
}
