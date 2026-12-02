import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getJson } from "./client";

vi.mock("server-only", () => ({}));

const fetchMock = vi.fn<typeof fetch>();
const baseUrl = "https://api.example.test";

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", baseUrl);
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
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

  it("returns undefined for an allowed 404 even if the body is not JSON", async () => {
    fetchMock.mockResolvedValueOnce(new Response("Not found", { status: 404 }));

    await expect(
      getJson("/products/missing", { allowNotFound: true }),
    ).resolves.toBeUndefined();
  });

  it("rejects a 404 by default", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(getJson("/products/missing")).rejects.toThrow("status 404");
  });

  it("rejects other HTTP errors when 404 is allowed", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(
      getJson("/products/rose", { allowNotFound: true }),
    ).rejects.toThrow("status 500");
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
  });
});
