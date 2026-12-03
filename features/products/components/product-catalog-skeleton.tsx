import { Skeleton } from "@/components/skeleton";
import { t } from "@/literals";

export function ProductCatalogSkeleton() {
  return (
    <div role="status" className="mx-auto max-w-300">
      <span className="sr-only">{t("products.loading")}</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <Skeleton className="mx-auto mb-petal-xl h-petal-l max-w-150 rounded-petal-2xs" />

        <div className="grid gap-petal-s md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col gap-petal-xs rounded-petal-m bg-neutral-100 p-petal-xs shadow-e1"
            >
              <div className="space-y-petal-2xs">
                <div className="flex h-10.5 items-center">
                  <Skeleton className="h-7 w-3/5" />
                </div>
                <div className="flex h-petal-s items-center">
                  <Skeleton className="h-4 w-2/5" />
                </div>
              </div>
              <Skeleton className="h-75 rounded-petal-s" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
