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
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-petal-2xs rounded-petal-full bg-accent-600 px-petal-xs py-petal-2xs font-sans text-b2 text-neutral-100 not-disabled:hover:bg-accent-500 not-disabled:active:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-800 ${className}`}
    >
      {children}
    </Component>
  );
}
