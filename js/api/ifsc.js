import { request, ApiError } from './apiClient.js';

/* Razorpay IFSC API. Unknown codes return HTTP 404, which the client maps to NOT_FOUND. */
export async function lookupIfsc(code, { signal } = {}) {
  const d = await request(`https://ifsc.razorpay.com/${encodeURIComponent(code)}`, { signal });
  if (!d || typeof d !== 'object' || typeof d.BANK !== 'string' || typeof d.IFSC !== 'string') {
    throw new ApiError('PARSE', 'Unexpected IFSC response');
  }
  return {
    ifsc: d.IFSC, bank: d.BANK, branch: d.BRANCH ?? '', address: d.ADDRESS ?? '',
    city: d.CITY ?? '', district: d.DISTRICT ?? '', state: d.STATE ?? '',
    micr: d.MICR ?? '', swift: d.SWIFT ?? '', contact: d.CONTACT ?? '',
    upi: d.UPI === true, neft: d.NEFT === true, rtgs: d.RTGS === true, imps: d.IMPS === true,
  };
}
