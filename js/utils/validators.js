/* Each validator returns null when valid, or an i18n key describing the problem. */
export const digitsOnly = (v) => v.replace(/\D/g, '');
export const cleanIfsc = (v) => v.replace(/[^a-z0-9]/gi, '').toUpperCase();

export function validatePin(value) {
  const v = value.trim();
  if (!v) return 'err.required';
  return /^[1-9]\d{5}$/.test(v) ? null : 'err.pin';
}

export function validateIfsc(value) {
  const v = value.trim().toUpperCase();
  if (!v) return 'err.required';
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v) ? null : 'err.ifsc';
}

export function validateRequired(value) {
  return value.trim() ? null : 'err.required';
}

/* City names: letters in any script, spaces, dots, hyphens and apostrophes; at least 2 characters. */
export function validateCity(value) {
  const v = value.trim();
  if (!v) return 'err.required';
  return v.length >= 2 && /^[\p{L}\p{M}\s.'-]+$/u.test(v) ? null : 'err.city';
}
