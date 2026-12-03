import { t } from "@/literals";

import { getCachedProducts } from "../product.queries";
import { ProductList } from "./product-list";

export async function ProductCatalog() {
  let products;
  try {
    products = await getCachedProducts();
  } catch (error) {
    console.error("Could not load the product catalog.", error);

    return (
      <p role="alert" className="text-center text-error-600">
        {t("products.loadError")}
      </p>
    );
  }

  return <ProductList products={products} />;
}
