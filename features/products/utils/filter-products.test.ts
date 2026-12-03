import { describe, expect, it } from "vitest";

import { filterProducts } from "./filter-products";
import type { ProductDto } from "../product.dto";

const products: ProductDto[] = [
  {
    id: "orchid",
    name: "Orquídea",
    binomial: "Ophrys tenthredinifera",
    price: 4.95,
    imgUrl: "https://example.com/orchid.jpg",
  },
  {
    id: "rose",
    name: "Rosa de damasco",
    binomial: "Rosa damascena",
    price: 10.5,
    imgUrl: "https://example.com/rose.jpg",
  },
  {
    id: "wild-rose",
    name: "Rosa silvestre",
    price: 20.45,
    imgUrl: "https://example.com/wild-rose.jpg",
  },
];

describe("filterProducts", () => {
  it("matches common names regardless of case, accents, or surrounding spaces", () => {
    expect(filterProducts(products, "  ORQUIDEA ")).toEqual([products[0]]);
  });

  it("matches scientific names", () => {
    expect(filterProducts(products, "tenthredinifera")).toEqual([products[0]]);
  });

  it("preserves API order for matches and restores the catalog for a blank query", () => {
    expect(filterProducts(products, "rosa")).toEqual(products.slice(1));
    expect(filterProducts(products, " ")).toBe(products);
  });

  it("returns an empty result for a missing match or an empty catalog", () => {
    expect(filterProducts(products, "cactus")).toEqual([]);
    expect(filterProducts([], "rosa")).toEqual([]);
  });
});
