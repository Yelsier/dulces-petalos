export const siteUrl = new URL(process.env.SITE_URL ?? "http://localhost:3000");

if (!["http:", "https:"].includes(siteUrl.protocol)) {
  throw new Error("SITE_URL must be an absolute HTTP or HTTPS URL.");
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
