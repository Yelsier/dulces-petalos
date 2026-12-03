import { describe, expect, it } from "vitest";

import type { ProductDto } from "./product.dto";
import {
  getProductMetadata,
  getProductStructuredData,
  getProductUrl,
} from "./product.seo";

const product: ProductDto = {
  id: "aloe",
  name: "Aloe",
  binomial: "Aloe vera",
  price: 3.25,
  imgUrl: "https://images.example/aloe.jpg",
};

const origin = new URL(process.env.SITE_URL ?? "http://localhost:3000").origin;

describe("product SEO", () => {
  it("keeps route characters inside an encoded product ID", () => {
    expect(getProductUrl("aloe /?#")).toBe(
      `${origin}/products/aloe%20%2F%3F%23`,
    );
  });

  it("uses product-specific canonical and social metadata", () => {
    expect(getProductMetadata(product)).toMatchObject({
      title: "Aloe",
      description: expect.stringContaining("Aloe vera"),
      alternates: { canonical: `${origin}/products/aloe` },
      openGraph: {
        url: `${origin}/products/aloe`,
        images: [{ url: product.imgUrl, alt: "Planta de Aloe (Aloe vera)" }],
      },
      twitter: { card: "summary_large_image" },
    });
  });

  it.each([
    [0, "0.00"],
    [3.25, "3.25"],
  ])("describes the real offer for a price of %s EUR", (price, expected) => {
    const structuredData = getProductStructuredData({ ...product, price });

    expect(structuredData["@graph"]).toContainEqual(
      expect.objectContaining({
        "@type": "Product",
        name: "Aloe",
        offers: {
          "@type": "Offer",
          url: `${origin}/products/aloe`,
          price: expected,
          priceCurrency: "EUR",
        },
      }),
    );
  });

  it("matches the visible breadcrumb with absolute URLs in order", () => {
    expect(getProductStructuredData(product)["@graph"]).toContainEqual(
      expect.objectContaining({
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: `${origin}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Aloe",
            item: `${origin}/products/aloe`,
          },
        ],
      }),
    );
  });

  it("handles an absent scientific name and omits unsupported product claims", () => {
    const data = { ...product, binomial: undefined };
    const serialized = JSON.stringify(getProductStructuredData(data));

    expect(getProductMetadata(data).description).not.toContain("undefined");
    expect(serialized).not.toMatch(/alternateName|availability|aggregateRating|review/);
  });
});
