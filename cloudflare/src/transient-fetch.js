const RETRYABLE_PROVIDER_STATUSES = new Set([500, 502, 503, 504]);
const DEFAULT_RETRY_DELAY_MS = 500;

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

/**
 * Retry a provider request at most once after a network failure or a transient
 * upstream status. Quota/auth/client errors are returned without retrying.
 *
 * @param {(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>} fetcher
 * @param {RequestInfo | URL} input
 * @param {RequestInit} init
 * @param {(milliseconds: number) => Promise<void>} sleep
 * @returns {Promise<Response>}
 */
export async function fetchWithTransientRetry(fetcher, input, init, sleep = wait) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let response;
    try {
      response = await fetcher(input, init);
    } catch (error) {
      if (attempt === 1) throw error;
      await sleep(DEFAULT_RETRY_DELAY_MS);
      continue;
    }

    if (attempt === 1 || !RETRYABLE_PROVIDER_STATUSES.has(response.status)) {
      return response;
    }
    await sleep(DEFAULT_RETRY_DELAY_MS);
  }

  throw new Error("Provider retry loop ended unexpectedly");
}
