import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { t } from "@/literals";
import { formatPrice } from "@/utils/format-price";

import { getCachedProduct } from "../../product.queries";
import { getProductStructuredData } from "../../product.seo";
import { ProductDetailImage } from "./product-detail-image";

export async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let product;

  try {
    product = await getCachedProduct(id);
  } catch (error) {
    console.error("Could not load the product detail.", error);

    return (
      <div className="space-y-petal-s">
        <p role="alert" className="text-error-600">
          {t("products.detail.loadError")}
        </p>
        <Button asChild>
          <Link href="/" title={t("products.detail.backToCatalog")}>
            {t("products.detail.backToCatalog")}
          </Link>
        </Button>
      </div>
    );
  }

  if (product === null) {
    notFound();
  }

  const { name, binomial, price, wateringsPerWeek, fertilizerType } = product;

  return (
    <>
      <JsonLd data={getProductStructuredData(product)} />
      <nav aria-label={t("products.detail.breadcrumb")} className="mb-petal-xl">
        <ol role="list" className="flex items-center gap-petal-2xs text-neutral-800">
          <li>
            <Link
              href="/"
              title={t("products.detail.backToCatalog")}
              className="rounded-sm hover:text-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
            >
              {t("products.detail.home")}
            </Link>
          </li>
          <li aria-hidden="true">
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
              <path d="m5 6 6 6-6 6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </li>
          <li aria-current="page" className="min-w-0 wrap-break-word">
            {name}
          </li>
        </ol>
      </nav>

      <article className="grid items-start gap-y-petal-l md:grid-cols-2">
        <ProductDetailImage name={name} binomial={binomial} imgUrl={product.imgUrl} />

        <div className="min-w-0 space-y-petal-s md:pl-petal-l">
          <div className="space-y-petal-2xs">
            <h1 className="font-heading text-h1 wrap-break-word">{name}</h1>
            {binomial ? (
              <p className="text-neutral-800 wrap-break-word">{binomial}</p>
            ) : null}
          </div>

          <p className="font-heading text-h4">{formatPrice(price, "EUR")}</p>

          {wateringsPerWeek !== undefined || fertilizerType ? (
            <ul className="list-['·_'] space-y-petal-2xs pl-petal-xs text-b2">
              {wateringsPerWeek !== undefined ? (
                <li>{t("products.detail.waterings", { count: wateringsPerWeek })}</li>
              ) : null}
              {fertilizerType ? (
                <li className="wrap-break-word">
                  {t("products.detail.fertilizer", { type: fertilizerType })}
                </li>
              ) : null}
            </ul>
          ) : null}

          <Button className="w-full md:w-auto">
            {t("products.detail.addToCart")}
          </Button>
        </div>
      </article>
    </>
  );
}
