const productsPath = "/api/v1/product";

export const productV1Endpoints = {
  list: productsPath,
  detail: `${productsPath}/:id`,
} as const;
