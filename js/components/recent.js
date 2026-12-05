import { h } from '../utils/dom.js';
import { t } from '../i18n.js';
import { storage } from '../utils/storage.js';
import { confirmDialog } from './modal.js';

const MAX = 5;

/*
 * "Recent searches" chips saved on this device.
 * Items are { label, value, data? }. Selecting one calls onSelect(item). Hidden while empty.
 */
export function RecentSearches({ key, onSelect, onClear }) {
  const load = () => {
    try {
      const list = JSON.parse(storage.get(key, '[]'));
      return Array.isArray(list)
        ? list.filter((i) => i && typeof i.value === 'string' && typeof i.label === 'string').slice(0, MAX)
        : [];
    } catch { return []; }
  };
  let items = load();
  const el = h('div', { class: 'recent' });

  function render() {
    el.hidden = items.length === 0;
    el.replaceChildren(
      h('div', { class: 'recent-head' },
        h('h3', { class: 'recent-title', 'data-i18n': 'recent.title' }, t('recent.title')),
        h('button', { class: 'btn btn-ghost small-btn', type: 'button', 'data-i18n': 'btn.clear', onClick: clear }, t('btn.clear'))),
      h('ul', { class: 'chips' },
        items.map((item) => h('li', {}, h('button', { class: 'chip', type: 'button', onClick: () => onSelect(item) }, item.label)))));
  }

  async function clear() {
    const ok = await confirmDialog({ titleKey: 'recent.clear.title', messageKey: 'recent.clear.msg', confirmKey: 'recent.clear.confirm' });
    if (!ok) return;
    items = [];
    storage.remove(key);
    render();
    onClear?.();
  }

  render();
  return {
    el,
    add(item) {
      items = [item, ...items.filter((i) => i.label !== item.label)].slice(0, MAX);
      storage.set(key, JSON.stringify(items));
      render();
    },
  };
}
