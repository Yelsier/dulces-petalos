import * as v from "valibot";

import { nonEmptyText } from "@/utils/non-empty-text";

export const ProductDtoSchema = v.object({
  id: nonEmptyText,
  name: nonEmptyText,
  binomial: v.optional(nonEmptyText),
  price: v.pipe(v.number(), v.finite(), v.minValue(0)),
  imgUrl: v.pipe(v.string(), v.url()),
  wateringsPerWeek: v.optional(
    v.pipe(v.number(), v.safeInteger(), v.minValue(0)),
  ),
  fertilizerType: v.optional(nonEmptyText),
});

export type ProductDto = v.InferOutput<typeof ProductDtoSchema>;
