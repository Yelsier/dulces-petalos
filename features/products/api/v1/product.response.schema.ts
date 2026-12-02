import * as v from "valibot";

export const ProductV1ResponseSchema = v.object({
  id: v.string(),
  name: v.string(),
  binomialName: v.optional(v.string()),
  price: v.number(),
  imgUrl: v.string(),
  wateringsPerWeek: v.optional(v.number()),
  fertilizerType: v.optional(v.string()),
});

export const ProductListV1ResponseSchema = v.array(ProductV1ResponseSchema);

export type ProductV1Response = v.InferOutput<typeof ProductV1ResponseSchema>;
