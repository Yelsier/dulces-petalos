import Image from "next/image";
import { useId, useRef, type RefObject } from "react";

import { t } from "@/literals";

export function ProductSearch({
  value,
  onChange,
  inputRef: externalInputRef,
}: {
  value: string;
  onChange: (value: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const inputId = useId();
  const localInputRef = useRef<HTMLInputElement>(null);
  const inputRef = externalInputRef ?? localInputRef;

  return (
    <search className="mx-auto mb-petal-xl max-w-150">
      <label htmlFor={inputId} className="sr-only">
        {t("products.search")}
      </label>
      <div className="flex h-petal-l items-center gap-petal-2xs rounded-petal-2xs border-stroke-m border-neutral-400 bg-neutral-100 pr-petal-3xs pl-petal-xs focus-within:border-accent-500 focus-within:ring-2 focus-within:ring-accent-200">
        <Image src="/search.svg" alt="" width={24} height={24} draggable={false} />
        <input
          id={inputId}
          ref={inputRef}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t("products.search")}
          className="h-full min-w-0 flex-1 outline-none placeholder:text-neutral-800 [&::-webkit-search-cancel-button]:hidden"
        />
        {value.length > 0 ? (
          <button
            type="button"
            aria-label={t("products.clearSearch")}
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="flex size-petal-m shrink-0 cursor-pointer items-center justify-center rounded-petal-2xs text-neutral-800 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6 6L18 18M6 18L18 6" />
            </svg>
          </button>
        ) : null}
      </div>
    </search>
  );
}
