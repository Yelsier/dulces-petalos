import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getJson } from "./client";

vi.mock("server-only", () => ({}));

const fetchMock = vi.fn<typeof fetch>();
const baseUrl = "https://api.example.test";

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv("API_BASE_URL", baseUrl);
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("getJson", () => {
  it("requests a relative endpoint and returns its JSON", async () => {
    const body = [{ id: "rose" }];
    fetchMock.mockResolvedValueOnce(Response.json(body));

    await expect(getJson("/api/v1/product")).resolves.toEqual(body);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toBe(`${baseUrl}/api/v1/product`);
    expect(options?.headers).toEqual({ Accept: "application/json" });
    expect(options?.signal).toBeInstanceOf(AbortSignal);
  });

  it("sends the resolved path to fetch", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({}));

    await getJson("/products/:id", {
      pathParams: { id: "rose/1" },
    });

    expect(String(fetchMock.mock.calls[0][0])).toBe(
      `${baseUrl}/products/rose%2F1`,
    );
  });

  it("propagates path resolution errors before fetching", async () => {
    await expect(getJson("/products/:id")).rejects.toThrow(
      "Missing or empty API path parameter: id",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("handles an unresolved path according to allowNotFound", async () => {
    const pathParams = { id: ".." };

    await expect(
      getJson("/products/:id", { pathParams, allowNotFound: true }),
    ).resolves.toBeUndefined();
    await expect(getJson("/products/:id", { pathParams })).rejects.toThrow(
      "Invalid API path parameter",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a missing API base URL before fetching", async () => {
    vi.stubEnv("API_BASE_URL", undefined);

    await expect(getJson("/products")).rejects.toThrow("API_BASE_URL is required");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an invalid API base URL before fetching", async () => {
    vi.stubEnv("API_BASE_URL", "invalid-url");

    await expect(getJson("/products")).rejects.toBeInstanceOf(TypeError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns undefined for an allowed 404 even if the body is not JSON", async () => {
    fetchMock.mockResolvedValueOnce(new Response("Not found", { status: 404 }));

    await expect(
      getJson("/products/missing", { allowNotFound: true }),
    ).resolves.toBeUndefined();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("rejects a 404 by default", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(getJson("/products/missing")).rejects.toThrow("status 404");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("rejects other HTTP errors when 404 is allowed", async () => {
    fetchMock.mockImplementation(async () => new Response(null, { status: 500 }));

    const assertion = expect(
      getJson("/products/rose", { allowNotFound: true }),
    ).rejects.toThrow("status 500");
    await vi.runAllTimersAsync();
    await assertion;
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("returns a successful JSON null response as null", async () => {
    fetchMock.mockResolvedValueOnce(Response.json(null));

    await expect(
      getJson("/products/rose", { allowNotFound: true }),
    ).resolves.toBeNull();
  });

  it("rejects malformed JSON in a successful response", async () => {
    fetchMock.mockResolvedValueOnce(new Response("Not JSON"));

    await expect(getJson("/products")).rejects.toBeInstanceOf(SyntaxError);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it.each([408, 429, 500, 502, 503, 504])(
    "recovers from HTTP %i with a fresh request after a delay",
    async (status) => {
      const failedResponse = new Response("Temporary failure", { status });
      fetchMock
        .mockResolvedValueOnce(failedResponse)
        .mockResolvedValueOnce(Response.json({ id: "rose" }));

      const result = getJson("/products/rose");
      await vi.advanceTimersByTimeAsync(249);
      expect(fetchMock).toHaveBeenCalledOnce();
      expect(failedResponse.body?.locked).toBe(false);
      expect(failedResponse.bodyUsed).toBe(true);
      await vi.advanceTimersByTimeAsync(1);

      await expect(result).resolves.toEqual({ id: "rose" });
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(fetchMock.mock.calls[1][0]).toEqual(fetchMock.mock.calls[0][0]);
      expect(fetchMock.mock.calls[1][1]?.signal).not.toBe(
        fetchMock.mock.calls[0][1]?.signal,
      );
    },
  );

  it("uses increasing delays and shares the retry budget across failure types", async () => {
    fetchMock
      .mockRejectedValueOnce(new TypeError("fetch failed"))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json([]));

    const result = getJson("/products");
    await vi.advanceTimersByTimeAsync(250);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(499);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);

    await expect(result).resolves.toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it.each([400, 401, 403, 422, 501, 505])(
    "does not retry HTTP %i",
    async (status) => {
      fetchMock.mockResolvedValueOnce(new Response(null, { status }));

      await expect(getJson("/products")).rejects.toThrow(`status ${status}`);
      expect(fetchMock).toHaveBeenCalledOnce();
    },
  );

  it.each([
    new TypeError("fetch failed"),
    new DOMException("Timed out", "TimeoutError"),
  ])("preserves the final network or timeout error: %s", async (error) => {
    fetchMock.mockRejectedValue(error);

    const assertion = expect(getJson("/products")).rejects.toBe(error);
    await vi.runAllTimersAsync();
    await assertion;
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("recovers after a timeout and gives each attempt a 5-second timeout", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    fetchMock
      .mockRejectedValueOnce(new DOMException("Timed out", "TimeoutError"))
      .mockResolvedValueOnce(Response.json([]));

    const result = getJson("/products");
    await vi.runAllTimersAsync();

    await expect(result).resolves.toEqual([]);
    expect(timeout.mock.calls).toEqual([[5_000], [5_000]]);
  });

  it.each([new DOMException("Cancelled", "AbortError"), new Error("Unexpected")])(
    "does not retry cancellations or unrelated errors: %s",
    async (error) => {
      fetchMock.mockRejectedValueOnce(error);

      await expect(getJson("/products")).rejects.toBe(error);
      expect(fetchMock).toHaveBeenCalledOnce();
    },
  );

  it.each(["1", "Thu, 03 Dec 2026 12:00:01 GMT"])(
    "respects Retry-After: %s",
    async (retryAfter) => {
      vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
      fetchMock
        .mockResolvedValueOnce(
          new Response(null, { status: 429, headers: { "Retry-After": retryAfter } }),
        )
        .mockResolvedValueOnce(Response.json([]));

      const result = getJson("/products");
      await vi.advanceTimersByTimeAsync(999);
      expect(fetchMock).toHaveBeenCalledOnce();
      await vi.advanceTimersByTimeAsync(1);

      await expect(result).resolves.toEqual([]);
      expect(fetchMock).toHaveBeenCalledTimes(2);
    },
  );

  it.each(["invalid", "0", "Thu, 03 Dec 2026 11:59:59 GMT"])(
    "keeps the backoff for an invalid, zero or past Retry-After: %s",
    async (retryAfter) => {
      vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
      fetchMock
        .mockResolvedValueOnce(
          new Response(null, { status: 503, headers: { "Retry-After": retryAfter } }),
        )
        .mockResolvedValueOnce(Response.json([]));

      const result = getJson("/products");
      await vi.advanceTimersByTimeAsync(249);
      expect(fetchMock).toHaveBeenCalledOnce();
      await vi.advanceTimersByTimeAsync(1);

      await expect(result).resolves.toEqual([]);
    },
  );

  it.each(["3", "9".repeat(400), "Thu, 03 Dec 2026 12:00:03 GMT"])(
    "fails without retrying early when Retry-After exceeds the delay budget: %s",
    async (retryAfter) => {
      vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
      fetchMock.mockResolvedValueOnce(
        new Response(null, { status: 503, headers: { "Retry-After": retryAfter } }),
      );

      await expect(getJson("/products")).rejects.toThrow("status 503");
      expect(fetchMock).toHaveBeenCalledOnce();
    },
  );

  it("preserves missing-resource handling after a transient failure", async () => {
    fetchMock
      .mockRejectedValueOnce(new TypeError("fetch failed"))
      .mockResolvedValueOnce(new Response("Not found", { status: 404 }));

    const result = getJson("/products/missing", { allowNotFound: true });
    await vi.runAllTimersAsync();

    await expect(result).resolves.toBeUndefined();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
