/*
 * fetch wrapper: timeout, retry with exponential backoff, cancellation, JSON parsing.
 * Every failure becomes an ApiError with a stable `code`:
 *   OFFLINE | TIMEOUT | NETWORK | NOT_FOUND | HTTP | PARSE | ABORTED
 */
export class ApiError extends Error {
  constructor(code, message, { status = null, cause } = {}) {
    super(message, { cause });
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
  get retryable() {
    return this.code === 'TIMEOUT' || this.code === 'NETWORK' ||
      (this.code === 'HTTP' && (this.status >= 500 || this.status === 429));
  }
}

const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
const aborted = () => new ApiError('ABORTED', 'Request cancelled');

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(aborted());
    const id = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(id); reject(aborted()); }, { once: true });
  });
}

async function attempt(url, { timeout, signal, headers }) {
  if (signal?.aborted) throw aborted();
  const ctrl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; ctrl.abort(); }, timeout);
  const onAbort = () => ctrl.abort();
  signal?.addEventListener('abort', onAbort, { once: true });

  // Work out why an abort/failure happened: our timer, the caller, or the network
  const classify = (cause, fallbackCode, fallbackMsg) => {
    if (timedOut) return new ApiError('TIMEOUT', `Timed out after ${timeout}ms`, { cause });
    if (signal?.aborted) return aborted();
    return new ApiError(fallbackCode, fallbackMsg, { cause });
  };

  try {
    let res;
    try {
      res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json', ...headers } });
    } catch (err) {
      throw classify(err, 'NETWORK', 'Network request failed');
    }
    if (res.status === 404) throw new ApiError('NOT_FOUND', 'Not found', { status: 404 });
    if (!res.ok) throw new ApiError('HTTP', `HTTP ${res.status}`, { status: res.status });
    try {
      return await res.json();
    } catch (err) {
      throw classify(err, 'PARSE', 'Response was not valid JSON');
    }
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function request(url, { timeout = 8000, retries = 2, backoff = 500, signal, headers } = {}) {
  if (isOffline()) throw new ApiError('OFFLINE', 'No internet connection');
  let lastError;
  for (let i = 0; i <= retries; i++) {
    try {
      return await attempt(url, { timeout, signal, headers });
    } catch (err) {
      lastError = err;
      if (!(err instanceof ApiError) || !err.retryable || i === retries) throw err;
      if (isOffline()) throw new ApiError('OFFLINE', 'No internet connection');
      await sleep(backoff * 2 ** i, signal);
    }
  }
  throw lastError;
}

export function buildUrl(base, params = {}) {
  const url = new URL(base);
  for (const [k, v] of Object.entries(params)) if (v != null && v !== '') url.searchParams.set(k, v);
  return url.toString();
}

/*
 * Stale-response guard. Call next() before each request: it cancels the previous
 * one and returns a signal for the new one, so slow old replies can't overwrite newer ones.
 */
export function latestRequest() {
  let ctrl;
  return { next() { ctrl?.abort(); ctrl = new AbortController(); return ctrl.signal; } };
}
