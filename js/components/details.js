import { h } from '../utils/dom.js';
import { t } from '../i18n.js';

/* rows: [i18nKey, value (string or Node)]. Rows with empty values are skipped. */
export function DetailList(rows) {
  return h('dl', { class: 'details' },
    rows.filter(([, v]) => v !== '' && v != null).flatMap(([key, value]) => [h('dt', {}, t(key)), h('dd', {}, value)]));
}
