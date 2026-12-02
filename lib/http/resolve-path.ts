export function resolvePath(path: string, pathParams: Record<string, string>) {
  const [pathname] = path.split(/[?#]/, 1);
  const segments = pathname.split("/");

  for (const [index, segment] of segments.entries()) {
    if (!segment.startsWith(":")) continue;

    const name = segment.slice(1);
    const value = Object.hasOwn(pathParams, name) ? pathParams[name] : undefined;

    if (!value) {
      throw new TypeError(`Missing or empty API path parameter: ${name}`);
    }

    if (value === "." || value === "..") {
      return undefined;
    }

    segments[index] = encodeURIComponent(value);
  }

  return segments.join("/") + path.slice(pathname.length);
}
