import { Skeleton } from "@/components/skeleton";
import { t } from "@/literals";

export function ProductDetailSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">{t("products.detail.loading")}</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="mb-petal-xl flex h-petal-s items-center gap-petal-2xs">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-4 w-16" />
        </div>

        <div className="grid items-start gap-y-petal-l md:grid-cols-2">
          <Skeleton className="h-62.5 rounded-petal-m md:aspect-2/3 md:h-auto" />

          <div className="min-w-0 space-y-petal-s md:pl-petal-l">
            <div className="space-y-petal-2xs">
              <div className="flex h-18 items-center">
                <Skeleton className="h-12 w-3/5" />
              </div>
              <div className="flex h-petal-s items-center">
                <Skeleton className="h-4 w-2/5" />
              </div>
            </div>

            <div className="flex h-10.5 items-center">
              <Skeleton className="h-8 w-24" />
            </div>

            <div className="space-y-petal-2xs pl-petal-xs">
              <div className="flex h-5.25 items-center">
                <Skeleton className="h-3.5 w-3/5" />
              </div>
              <div className="flex h-5.25 items-center">
                <Skeleton className="h-3.5 w-1/2" />
              </div>
            </div>

            <Skeleton className="h-11 w-full rounded-petal-full md:w-34" />
          </div>
        </div>
      </div>
    </div>
  );
}
