import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { t } from "@/literals";
import { formatPrice } from "@/utils/format-price";
import type { ProductDto } from "../product.dto";
import { getProductImageAlt } from "../utils/product-image-alt";

export function ProductCard({
  product,
  loading = "lazy",
  headingLevel = 2,
}: {
  product: ProductDto;
  loading?: "eager" | "lazy";
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}) {
  const [failedImage, setFailedImage] = useState<string>();
  const { name, binomial, imgUrl, price } = product;
  const Heading = `h${headingLevel}` as const;

  return (
    <article className="group/product relative flex h-full flex-col gap-petal-xs rounded-petal-m bg-neutral-100 p-petal-xs shadow-e1">
      <div className="space-y-petal-2xs">
        <Heading className="font-heading text-h4 wrap-break-word">
          <Link
            href={`/products/${encodeURIComponent(product.id)}`}
            title={t("products.viewDetails", { name })}
            className="after:absolute after:inset-0 after:z-1 after:rounded-petal-m focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-600"
          >
            {name}
          </Link>
        </Heading>
        <div className="min-h-petal-s">
          {binomial ? (
            <p className="text-neutral-800 wrap-break-word">{binomial}</p>
          ) : null}
        </div>
      </div>

      <div className="relative mt-auto grid h-75 place-items-center overflow-hidden rounded-petal-s bg-neutral-200 shadow-e1">
        {failedImage !== imgUrl ? (
          <Image
            src={imgUrl}
            alt={getProductImageAlt(product)}
            draggable={false}
            fill
            loading={loading}
            sizes="(min-width: 1232px) 352px, (min-width: 1024px) calc(33.33vw - 59px), (min-width: 768px) calc(50vw - 60px), calc(100vw - 64px)"
            className="object-cover transition-transform duration-400 ease-out motion-safe:group-[:hover]/product:scale-105 motion-reduce:transition-none"
            onError={() => setFailedImage(imgUrl)}
          />
        ) : (
          <span className="px-petal-xs text-center text-neutral-800">
            {t("products.imageUnavailable")}
          </span>
        )}

        <span className="absolute bottom-petal-2xs left-petal-2xs inline-flex min-h-petal-l items-center rounded-petal-full bg-neutral-100 px-petal-xs font-heading text-h6">
          {formatPrice(price, "EUR")}
        </span>
        <span
          aria-hidden="true"
          className="absolute right-petal-2xs bottom-petal-2xs flex size-petal-l items-center justify-center rounded-petal-full bg-neutral-100 transition-[background-color,translate] duration-300 ease-out group-[:hover]/product:bg-accent-600 motion-safe:group-[:hover]/product:-translate-y-1 motion-reduce:transition-none"
        >
          <Image
            src="/arrow.svg"
            alt=""
            draggable={false}
            width={24}
            height={24}
            className="rotate-45 transition-[filter] duration-300 ease-out group-[:hover]/product:invert motion-reduce:transition-none"
          />
        </span>
      </div>
    </article>
  );
}
