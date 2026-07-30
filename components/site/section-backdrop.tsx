import { cn } from "@/lib/utils";

export type BackdropPreset = "coast" | "texture" | "wash";

const PRESETS: Record<
  BackdropPreset,
  { src: string; overlay: string; imageOpacity: string }
> = {
  /** Soft coastal horizon - sand sections */
  coast: {
    src: "/backgrounds/section-coast.jpg",
    overlay: "bg-[var(--color-sand-50)]/88",
    imageOpacity: "opacity-40",
  },
  /** Architectural cream texture */
  texture: {
    src: "/backgrounds/section-texture.jpg",
    overlay: "bg-background/90",
    imageOpacity: "opacity-35",
  },
  /** Abstract navy/brass color wash */
  wash: {
    src: "/backgrounds/section-wash.jpg",
    overlay: "bg-[var(--color-secondary)]/85",
    imageOpacity: "opacity-45",
  },
};

/**
 * Layered section background:
 * 1) generated atmosphere photo (opacity)
 * 2) brand color wash (opacity)
 * Content sits above in a relative z-10 container.
 */
export default function SectionBackdrop({
  preset = "coast",
  className,
  imageOpacity,
  overlayClassName,
}: {
  preset?: BackdropPreset;
  className?: string;
  /** Override image opacity utility, e.g. opacity-30 */
  imageOpacity?: string;
  /** Override color layer, e.g. bg-primary/80 */
  overlayClassName?: string;
}) {
  const p = PRESETS[preset];
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src}
        alt=""
        className={cn(
          "absolute inset-0 size-full max-h-none max-w-none object-cover object-center",
          imageOpacity ?? p.imageOpacity,
        )}
      />
      <div className={cn("absolute inset-0", overlayClassName ?? p.overlay)} />
      {/* Soft edge vignette so photo doesn't fight type */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
    </div>
  );
}
