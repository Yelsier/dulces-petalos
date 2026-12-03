"use client";

import Image from "next/image";
import { useState } from "react";

import { t } from "@/literals";

import type { ProductDto } from "../../product.dto";
import { getProductImageAlt } from "../../utils/product-image-alt";

export function ProductDetailImage({
  name,
  binomial,
  imgUrl,
}: Pick<ProductDto, "name" | "binomial" | "imgUrl">) {
  const [failedImage, setFailedImage] = useState<string>();

  return (
    <div className="relative grid h-62.5 place-items-center overflow-hidden rounded-petal-m bg-neutral-300 md:aspect-2/3 md:h-auto">
      {failedImage !== imgUrl ? (
        <Image
          src={imgUrl}
          alt={getProductImageAlt({ name, binomial })}
          fill
          loading="eager"
          draggable={false}
          sizes="(min-width: 1232px) 600px, (min-width: 768px) calc(50vw - 16px), calc(100vw - 32px)"
          className="object-cover"
          onError={() => setFailedImage(imgUrl)}
        />
      ) : (
        <span className="px-petal-xs text-center text-neutral-800">
          {t("products.imageUnavailable")}
        </span>
      )}
    </div>
  );
}
