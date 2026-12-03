import { t } from "@/literals";

import type { ProductDto } from "../product.dto";

export function getProductImageAlt({
  name,
  binomial,
}: Pick<ProductDto, "name" | "binomial">): string {
  return binomial
    ? t("products.imageAltWithBinomial", { name, binomial })
    : t("products.imageAlt", { name });
}
