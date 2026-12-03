import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProductDetail } from "@/features/products/components/detail/product-detail";
import { ProductDetailSkeleton } from "@/features/products/components/detail/product-detail-skeleton";
import { getCachedProduct } from "@/features/products/product.queries";
import { getProductMetadata } from "@/features/products/product.seo";
import { t } from "@/literals";

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  let product;

  try {
    product = await getCachedProduct(id);
  } catch (error) {
    console.error("Could not load product metadata.", error);
    return {
      title: t("products.detail.loadError"),
      robots: { index: false, follow: true },
    };
  }

  if (product === null) {
    notFound();
  }

  return getProductMetadata(product);
}

export default function Page({ params }: PageProps<"/products/[id]">) {
  return (
    <main className="flex-1 bg-neutral-200 px-petal-xs py-petal-xl">
      <div className="mx-auto max-w-300">
        <Suspense fallback={<ProductDetailSkeleton />}>
          <ProductDetail params={params} />
        </Suspense>
      </div>
    </main>
  );
}
