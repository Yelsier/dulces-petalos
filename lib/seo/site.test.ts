import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("SEO site URL", () => {
  it("uses localhost when SITE_URL is absent", async () => {
    vi.stubEnv("SITE_URL", undefined);
    const { absoluteUrl } = await import("./site");

    expect(absoluteUrl("/sitemap.xml")).toBe("http://localhost:3000/sitemap.xml");
  });

  it("uses the configured public URL for absolute links", async () => {
    vi.stubEnv("SITE_URL", "https://plants.example");
    const { absoluteUrl } = await import("./site");

    expect(absoluteUrl("/products/aloe")).toBe(
      "https://plants.example/products/aloe",
    );
  });

  it.each(["/relative", "javascript:alert(1)"])(
    "rejects an invalid site URL: %s",
    async (url) => {
      vi.stubEnv("SITE_URL", url);

      await expect(import("./site")).rejects.toThrow();
    },
  );
});
