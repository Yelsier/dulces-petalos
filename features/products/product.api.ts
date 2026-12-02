import { productRepositoryV1 } from "./api/v1/product.repository";
import { createProductService } from "./product.service";

const service = createProductService(productRepositoryV1);

export const { listProducts, getProduct } = service;
