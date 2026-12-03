import { ProductCatalog } from "@/features/products/components/product-catalog";
import { t } from "@/literals";

export default function Page() {
  return (
    <main className="flex-1 bg-neutral-200 px-petal-xs py-petal-xl">
      <h1 className="sr-only">{t("products.title")}</h1>
      <ProductCatalog />
    </main>
  );
}
