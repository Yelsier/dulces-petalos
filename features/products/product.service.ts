import type { ProductRepository } from "./product.repository";

export function createProductService(repository: ProductRepository) {
  return {
    listProducts: () => repository.list(),
    getProduct: (id: string) => repository.getById(id),
  };
}
