import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";

export function Button({
  children,
  asChild = false,
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      {...props}
      type={asChild ? undefined : type}
      className={`petal-button inline-flex min-h-11 cursor-pointer items-center justify-center gap-petal-2xs rounded-petal-full px-petal-xs py-petal-2xs font-sans text-b2 text-neutral-100 transition-[background-color,box-shadow,translate,scale] duration-200 ease-out not-disabled:active:bg-accent-600 not-disabled:active:shadow-e0 motion-safe:not-disabled:active:translate-y-0 motion-safe:not-disabled:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-800 motion-reduce:transition-none ${className}`}
    >
      {children}
    </Component>
  );
}
