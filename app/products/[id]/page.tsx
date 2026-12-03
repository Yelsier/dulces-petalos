import { Suspense } from "react";

import { ProductDetail } from "@/features/products/components/product-detail";
import { t } from "@/literals";

export default function Page({ params }: PageProps<"/products/[id]">) {
  return (
    <main className="flex-1 bg-neutral-200 px-petal-xs py-petal-xl">
      <div className="mx-auto max-w-300">
        <Suspense fallback={<p role="status">{t("products.detail.loading")}</p>}>
          <ProductDetail params={params} />
        </Suspense>
      </div>
    </main>
  );
}
