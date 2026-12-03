import Link from "next/link";

import { Button } from "@/components/button";
import { t } from "@/literals";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center gap-petal-s bg-neutral-200 px-petal-xs py-petal-xl text-center">
      <h1 className="font-heading text-h4">{t("products.detail.notFound")}</h1>
      <Button asChild>
        <Link href="/" title={t("products.detail.backToCatalog")}>
          {t("products.detail.backToCatalog")}
        </Link>
      </Button>
    </main>
  );
}
