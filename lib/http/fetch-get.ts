import "server-only";

const MAX_RETRIES = 2;
const MAX_RETRY_DELAY_MS = 2_000;
const ATTEMPT_TIMEOUT_MS = 5_000;
const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

class RetryableHttpError extends Error {
  constructor(
    status: number,
    readonly retryAfter: string | null,
  ) {
    super(`HTTP request failed with status ${status}`);
  }
}

function retryDelay(retryAfter: string | null, attempt: number): number {
  const backoff = 250 * 2 ** attempt;

  if (retryAfter === null) return backoff;

  const delay = /^\d+$/.test(retryAfter)
    ? Number(retryAfter) * 1_000
    : Date.parse(retryAfter) - Date.now();

  return Number.isNaN(delay) ? backoff : Math.max(backoff, delay);
}

function canRetry(error: unknown): boolean {
  return (
    error instanceof RetryableHttpError ||
    error instanceof TypeError ||
    (error instanceof Error && error.name === "TimeoutError")
  );
}

async function request(url: URL): Promise<Response> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    // A fresh signal also bypasses React's per-render fetch memoization.
    signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
  });

  if (RETRYABLE_STATUSES.has(response.status)) {
    const error = new RetryableHttpError(
      response.status,
      response.headers.get("Retry-After"),
    );
    await response.body?.cancel();
    throw error;
  }

  return response;
}

export async function fetchGet(url: URL, attempt = 0): Promise<Response> {
  try {
    return await request(url);
  } catch (error) {
    if (attempt >= MAX_RETRIES || !canRetry(error)) throw error;

    const delay = retryDelay(
      error instanceof RetryableHttpError ? error.retryAfter : null,
      attempt,
    );

    // Fail instead of retrying earlier than the server permits or holding a render.
    if (delay > MAX_RETRY_DELAY_MS) throw error;

    await new Promise((resolve) => setTimeout(resolve, delay));
    return fetchGet(url, attempt + 1);
  }
}
