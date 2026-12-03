import type { ProductDto } from "../product.dto";

function normalizeSearchText(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function filterProducts(products: readonly ProductDto[], query: string) {
  const search = normalizeSearchText(query.trim());

  if (search === "") {
    return products;
  }

  return products.filter(({ name, binomial }) =>
    normalizeSearchText(name).includes(search) ||
    normalizeSearchText(binomial ?? "").includes(search),
  );
}
