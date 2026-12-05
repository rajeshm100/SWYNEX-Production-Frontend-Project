import { ApiError } from './apiClient.js';

/* Maps any error to i18n keys for the title/hint and says whether "Try again" makes sense. */
export function describeError(error) {
  let kind = 'generic';
  if (error instanceof ApiError) {
    if (error.code === 'HTTP') kind = error.status >= 500 || error.status === 429 ? 'server' : 'generic';
    else kind = { OFFLINE: 'offline', TIMEOUT: 'timeout', NETWORK: 'network', NOT_FOUND: 'notfound', PARSE: 'parse' }[error.code] ?? 'generic';
  }
  return { kind, titleKey: `err.${kind}.title`, hintKey: `err.${kind}.hint`, retryable: kind !== 'notfound' };
}

export const isAborted = (error) => error instanceof ApiError && error.code === 'ABORTED';
