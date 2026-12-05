import { t } from '../i18n.js';
import { showToast } from '../components/toast.js';

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(t('copied'));
  } catch {
    showToast(t('copyfail'), { type: 'error' });
  }
}
