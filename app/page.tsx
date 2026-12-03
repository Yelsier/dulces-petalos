import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductCatalog } from "@/features/products/components/product-catalog";
import { ProductCatalogSkeleton } from "@/features/products/components/product-catalog-skeleton";
import { t } from "@/literals";

export const metadata: Metadata = {
  title: t("products.title"),
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <main className="flex-1 bg-neutral-200 px-petal-xs py-petal-xl">
      <h1 className="sr-only">{t("products.title")}</h1>
      <Suspense fallback={<ProductCatalogSkeleton />}>
        <ProductCatalog />
      </Suspense>
    </main>
  );
}
