import "server-only";

import { fetchGet } from "./fetch-get";
import { resolvePath } from "./resolve-path";

function getApiUrl(path: string): URL {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is required.");
  }

  return new URL(path, baseUrl);
}

export async function getJson(
  path: string,
  {
    pathParams = {},
    allowNotFound = false,
  }: { pathParams?: Record<string, string>; allowNotFound?: boolean } = {},
): Promise<unknown> {
  const resolvedPath = resolvePath(path, pathParams);

  if (resolvedPath === undefined) {
    if (!allowNotFound) {
      throw new TypeError("Invalid API path parameter.");
    }

    return undefined;
  }

  const response = await fetchGet(getApiUrl(resolvedPath));

  if (allowNotFound && response.status === 404) {
    // Keep a missing resource distinct from a JSON null response.
    return undefined;
  }

  if (!response.ok) {
    throw new Error(`HTTP request failed with status ${response.status}`);
  }

  return response.json();
}
