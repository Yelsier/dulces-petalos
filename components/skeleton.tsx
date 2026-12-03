export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-petal-2xs bg-neutral-300 ${className}`}
    />
  );
}
