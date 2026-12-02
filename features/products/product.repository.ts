import type { ProductDto } from "./product.dto";

export interface ProductRepository {
  list(): Promise<ProductDto[]>;
  getById(id: string): Promise<ProductDto | null>;
}
