import { parse } from "valibot";

import { ProductDtoSchema, type ProductDto } from "../../product.dto";
import type { ProductV1Response } from "./product.response.schema";

export function adaptProductV1({
  binomialName,
  ...product
}: ProductV1Response): ProductDto {
  return parse(ProductDtoSchema, {
    ...product,
    ...(binomialName === undefined ? {} : { binomial: binomialName }),
  });
}
