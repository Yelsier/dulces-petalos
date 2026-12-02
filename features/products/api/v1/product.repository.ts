import { parse } from "valibot";

import { getJson } from "@/lib/http/client";
import { nonEmptyText } from "@/utils/non-empty-text";

import type { ProductRepository } from "../../product.repository";
import { adaptProductV1 } from "./product.adapter";
import { productV1Endpoints } from "./product.endpoints";
import {
  ProductListV1ResponseSchema,
  ProductV1ResponseSchema,
} from "./product.response.schema";

export const productRepositoryV1: ProductRepository = {
  async list() {
    const json = await getJson(productV1Endpoints.list);
    const products = parse(ProductListV1ResponseSchema, json);
    return products.map(adaptProductV1);
  },

  async getById(id) {
    const json = await getJson(productV1Endpoints.detail, {
      pathParams: { id: parse(nonEmptyText, id) },
      allowNotFound: true,
    });

    if (json === undefined) {
      return null;
    }

    return adaptProductV1(parse(ProductV1ResponseSchema, json));
  },
};
