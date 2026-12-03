import type { Metadata } from "next";

import { absoluteUrl } from "@/lib/seo/site";
import { t } from "@/literals";

import type { ProductDto } from "./product.dto";
import { getProductImageAlt } from "./utils/product-image-alt";

export function getProductUrl(id: string): string {
  return absoluteUrl(`/products/${encodeURIComponent(id)}`);
}

function getProductDescription(product: ProductDto): string {
  const name = product.binomial
    ? `${product.name} (${product.binomial})`
    : product.name;

  return t("products.detail.description", { name, siteName: t("site.name") });
}

export function getProductMetadata(product: ProductDto): Metadata {
  const url = getProductUrl(product.id);
  const description = getProductDescription(product);
  const socialTitle = `${product.name} | ${t("site.name")}`;
  const imageAlt = getProductImageAlt(product);

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url,
      siteName: t("site.name"),
      locale: "es_ES",
      images: [{ url: product.imgUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: product.imgUrl, alt: imageAlt }],
    },
  };
}

export function getProductStructuredData(product: ProductDto) {
  const url = getProductUrl(product.id);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        alternateName: product.binomial,
        description: getProductDescription(product),
        image: [product.imgUrl],
        url,
        offers: {
          "@type": "Offer",
          url,
          price: product.price.toFixed(2),
          priceCurrency: "EUR",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t("products.detail.home"),
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.name,
            item: url,
          },
        ],
      },
    ],
  };
}
