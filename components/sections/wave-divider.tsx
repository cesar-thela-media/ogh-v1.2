type Props = {
  className?: string;
  fill?: string;
};

/**
 * Subtle wave SVG divider. Used between sections to break the
 * single-color expanse without resorting to a hard horizontal rule.
 */
export function WaveDivider({
  className,
  fill = "currentColor",
}: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={className}
      style={{ display: "block", width: "100%", height: "60px" }}
    >
      <path
        d="M0 30 C 180 5, 360 55, 540 30 S 900 5, 1080 30 S 1440 55, 1440 30 L 1440 60 L 0 60 Z"
        fill={fill}
      />
    </svg>
  );
}
