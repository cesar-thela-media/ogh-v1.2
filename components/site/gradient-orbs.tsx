import { cn } from "@/lib/utils";

type Variant = "sand" | "navy" | "cream";

/**
 * Soft circular color gradients for section backgrounds.
 * Decorative only - pointer-events none, aria-hidden.
 */
export default function GradientOrbs({
  variant = "sand",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  if (variant === "navy") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden",
          className,
        )}
        aria-hidden
      >
        <div className="absolute -top-24 -left-16 size-[22rem] rounded-full bg-accent/25 blur-3xl sm:size-[28rem]" />
        <div className="absolute top-1/3 -right-20 size-[18rem] rounded-full bg-[var(--color-ocean)]/35 blur-3xl sm:size-[24rem]" />
        <div className="absolute -bottom-28 left-1/3 size-[20rem] rounded-full bg-primary-foreground/10 blur-3xl" />
      </div>
    );
  }

  if (variant === "cream") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden",
          className,
        )}
        aria-hidden
      >
        <div className="absolute -top-20 right-0 size-[20rem] rounded-full bg-accent/20 blur-3xl sm:size-[26rem]" />
        <div className="absolute bottom-0 -left-16 size-[18rem] rounded-full bg-primary/10 blur-3xl sm:size-[22rem]" />
      </div>
    );
  }

  /* sand / light sections */
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
    >
      <div className="absolute -top-28 -left-20 size-[24rem] rounded-full bg-accent/15 blur-3xl sm:size-[30rem]" />
      <div className="absolute top-1/2 -right-24 size-[20rem] rounded-full bg-primary/10 blur-3xl sm:size-[26rem]" />
      <div className="absolute -bottom-32 left-1/4 size-[16rem] rounded-full bg-[var(--color-ocean)]/10 blur-3xl" />
    </div>
  );
}
