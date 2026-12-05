import { request, ApiError } from './apiClient.js';
import { isAborted } from './errors.js';
import { storage } from '../utils/storage.js';

const URL = 'https://open.er-api.com/v6/latest/INR';
const CACHE_KEY = 'rates-v1';
const TTL_MS = 6 * 60 * 60 * 1000; // the API updates once a day

function readCache() {
  try {
    const c = JSON.parse(storage.get(CACHE_KEY, 'null'));
    return c && typeof c.fetchedAt === 'number' && c.data?.rates ? c : null;
  } catch { return null; }
}

async function fetchRates(signal) {
  const d = await request(URL, { signal });
  if (d?.result !== 'success' || !d.rates || typeof d.rates !== 'object' || !(d.rates.USD > 0)) {
    throw new ApiError('PARSE', 'Unexpected rates response');
  }
  return { rates: d.rates, updated: Number(d.time_last_update_unix) || Math.floor(Date.now() / 1000) };
}

/* Rates are quoted against INR. Fresh cache first, then the network, then a stale cache as a last resort. */
export async function getRates({ signal } = {}) {
  const cached = readCache();
  if (cached && Date.now() - cached.fetchedAt < TTL_MS) return { ...cached.data, stale: false };
  try {
    const data = await fetchRates(signal);
    storage.set(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), data }));
    return { ...data, stale: false };
  } catch (err) {
    if (cached && !isAborted(err)) return { ...cached.data, stale: true };
    throw err;
  }
}
