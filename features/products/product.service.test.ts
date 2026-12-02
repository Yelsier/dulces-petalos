import { describe, expect, it } from "vitest";

import type { ProductDto } from "./product.dto";
import type { ProductRepository } from "./product.repository";
import { createProductService } from "./product.service";

const product: ProductDto = {
  id: "rose",
  name: "Rose",
  price: 4,
  imgUrl: "https://example.test/rose.jpg",
};

function inMemoryRepository(products: ProductDto[]): ProductRepository {
  return {
    async list() {
      return products;
    },
    async getById(id) {
      return products.find((item) => item.id === id) ?? null;
    },
  };
}

describe("createProductService", () => {
  it("uses the injected repository to list and find products", async () => {
    const service = createProductService(inMemoryRepository([product]));

    await expect(service.listProducts()).resolves.toEqual([product]);
    await expect(service.getProduct("rose")).resolves.toEqual(product);
    await expect(service.getProduct("missing")).resolves.toBeNull();
  });

  it("keeps services backed by different repositories independent", async () => {
    const populated = createProductService(inMemoryRepository([product]));
    const empty = createProductService(inMemoryRepository([]));

    await expect(empty.listProducts()).resolves.toEqual([]);
    await expect(empty.getProduct("rose")).resolves.toBeNull();
    await expect(populated.getProduct("rose")).resolves.toEqual(product);
  });
});
