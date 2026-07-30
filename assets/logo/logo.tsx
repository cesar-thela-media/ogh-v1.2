import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /**
   * @deprecated Logo PNG already includes the wordmark.
   * Kept for call-site compatibility; ignored.
   */
  withWordmark?: boolean;
  /** Lighten for navy headers / footers */
  onDark?: boolean;
};

/**
 * Official OGH mark + wordmark from public/ogh-logo.png (251×106).
 * Do not render separate "Ocean Glory Homes" text - it is in the file.
 */
export default function Logo({ className, onDark = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ogh-logo.png"
        alt="Ocean Glory Homes"
        width={251}
        height={106}
        className={cn(
          "h-7 w-auto max-h-7 shrink-0 object-contain object-left sm:h-8 sm:max-h-8",
          onDark && "brightness-0 invert",
        )}
      />
    </span>
  );
}
