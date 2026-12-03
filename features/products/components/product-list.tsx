"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/button";
import { t } from "@/literals";

import { filterProducts } from "../utils/filter-products";
import type { ProductDto } from "../product.dto";
import { ProductCard } from "./product-card";
import { ProductSearch } from "./product-search";

export function ProductList({ products }: { products: readonly ProductDto[] }) {
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const results = filterProducts(products, query);
  const emptyMessage =
    products.length === 0
      ? t("products.emptyCatalog")
      : t("products.noResults");

  return (
    <div className="mx-auto max-w-300">
      <ProductSearch value={query} onChange={setQuery} inputRef={searchInputRef} />
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="text-center text-neutral-800"
      >
        {results.length === 0 ? (
          <p>{emptyMessage}</p>
        ) : (
          <p className="sr-only">
            {t("products.resultsCount", { count: results.length })}
          </p>
        )}
      </div>
      {results.length === 0 && products.length > 0 ? (
        <div className="mt-petal-xs flex justify-center">
          <Button
            onClick={() => {
              setQuery("");
              searchInputRef.current?.focus();
            }}
          >
            {t("products.clearFilters")}
          </Button>
        </div>
      ) : null}
      {results.length > 0 ? (
        <ul
          role="list"
          className="grid gap-petal-s md:grid-cols-2 lg:grid-cols-3"
        >
          {results.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
