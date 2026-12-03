import type { MetadataRoute } from "next";

import { getCachedProducts } from "@/features/products/product.queries";
import { getProductUrl } from "@/features/products/product.seo";
import { absoluteUrl } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getCachedProducts();

  return [
    { url: absoluteUrl("/") },
    ...products.map((product) => ({ url: getProductUrl(product.id) })),
  ];
}
