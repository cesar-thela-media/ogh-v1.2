import type { HomeStatus } from "@/lib/content/homes";
import { statusLabel } from "@/lib/content/homes";

const styles: Record<HomeStatus, string> = {
  "for-sale":
    "bg-[var(--color-accent)] text-[var(--color-primary)]",
  "under-contract":
    "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
  sold: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
};

export function StatusBadge({
  status,
  className = "",
}: {
  status: HomeStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] font-medium ${styles[status]} ${className}`}
    >
      {statusLabel[status]}
    </span>
  );
}
