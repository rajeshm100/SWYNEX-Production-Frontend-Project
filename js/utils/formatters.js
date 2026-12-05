import { t, getLang } from '../i18n.js';

const locale = () => (getLang() === 'hi' ? 'hi-IN' : 'en-IN');

/* ₹1,23,456.50 (Indian digit grouping) */
export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);

export const formatNumberIN = (n, maxFraction = 2) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: maxFraction }).format(n);

/* "1.5 crore" / "2.3 lakh", or null when the number is below one lakh */
export function formatLakhCrore(n) {
  const abs = Math.abs(n);
  if (abs >= 1e7) return `${formatNumberIN(n / 1e7)} ${t('unit.crore')}`;
  if (abs >= 1e5) return `${formatNumberIN(n / 1e5)} ${t('unit.lakh')}`;
  return null;
}

export const formatDateIN = (date, options = { dateStyle: 'medium' }) =>
  new Intl.DateTimeFormat(locale(), options).format(date);
