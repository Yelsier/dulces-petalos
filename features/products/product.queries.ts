import "server-only";

import { cacheLife } from "next/cache";

import { getProduct, listProducts } from "./product.api";

export async function getCachedProducts() {
  "use cache";

  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
  return listProducts();
}

export async function getCachedProduct(id: string) {
  "use cache";

  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
  return getProduct(id);
}
