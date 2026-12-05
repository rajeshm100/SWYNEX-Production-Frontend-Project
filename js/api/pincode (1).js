import { request, ApiError } from './apiClient.js';

/* India Post API. Returns HTTP 200 even for unknown PINs, with Status "Error", so we check the body. */
export async function lookupPin(pin, { signal } = {}) {
  const data = await request(`https://api.postalpincode.in/pincode/${encodeURIComponent(pin)}`, { signal });
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry || typeof entry.Status !== 'string') throw new ApiError('PARSE', 'Unexpected PIN response');
  if (entry.Status !== 'Success' || !Array.isArray(entry.PostOffice) || entry.PostOffice.length === 0) {
    throw new ApiError('NOT_FOUND', 'No post offices for this PIN', { status: 404 });
  }
  return entry.PostOffice.map((po) => ({
    name: String(po.Name ?? ''),
    branchType: String(po.BranchType ?? ''),
    delivers: po.DeliveryStatus === 'Delivery',
    district: String(po.District ?? ''),
    state: String(po.State ?? ''),
  }));
}
