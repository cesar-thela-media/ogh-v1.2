type Props = {
  size?: number;
  className?: string;
};

/**
 * Inline SVG badges. Replace the four WordPress hotlinked PNGs that
 * 404'd from /ocean-glory-homes/home/*.png. Kept simple, single-color
 * (warm off-white on a navy fill so they sit naturally in the footer).
 */
export function BBBBadge({ size = 96, className }: Props) {
  return (
    <svg
      viewBox="0 0 160 80"
      width={size * 2}
      height={size}
      role="img"
      aria-label="BBB Accredited Business"
      className={className}
    >
      <rect width="160" height="80" rx="6" fill="#0E2A47" />
      <text
        x="80"
        y="30"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="22"
        fontWeight="700"
      >
        BBB
      </text>
      <text
        x="80"
        y="52"
        textAnchor="middle"
        fill="#B08D57"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontSize="9"
        letterSpacing="2"
      >
        ACCREDITED
      </text>
      <text
        x="80"
        y="66"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontSize="8"
        letterSpacing="1.5"
      >
        BUSINESS
      </text>
    </svg>
  );
}

export function NAHBBadge({ size = 96, className }: Props) {
  return (
    <svg
      viewBox="0 0 160 80"
      width={size * 2}
      height={size}
      role="img"
      aria-label="National Association of Home Builders member"
      className={className}
    >
      <rect width="160" height="80" rx="6" fill="#0E2A47" />
      <text
        x="80"
        y="34"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="26"
        fontWeight="700"
      >
        NAHB
      </text>
      <text
        x="80"
        y="56"
        textAnchor="middle"
        fill="#B08D57"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontSize="8"
        letterSpacing="2"
      >
        MEMBER
      </text>
    </svg>
  );
}

export function TABadge({ size = 96, className }: Props) {
  return (
    <svg
      viewBox="0 0 160 80"
      width={size * 2}
      height={size}
      role="img"
      aria-label="Texas Association of Builders member"
      className={className}
    >
      <rect width="160" height="80" rx="6" fill="#0E2A47" />
      <text
        x="80"
        y="26"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="14"
        fontWeight="700"
      >
        TEXAS ASSN.
      </text>
      <text
        x="80"
        y="48"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="18"
        fontWeight="700"
      >
        BUILDERS
      </text>
      <text
        x="80"
        y="66"
        textAnchor="middle"
        fill="#B08D57"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontSize="8"
        letterSpacing="2"
      >
        MEMBER
      </text>
    </svg>
  );
}

export function CBHBABadge({ size = 96, className }: Props) {
  return (
    <svg
      viewBox="0 0 160 80"
      width={size * 2}
      height={size}
      role="img"
      aria-label="Coastal Bend Home Builders Association member"
      className={className}
    >
      <rect width="160" height="80" rx="6" fill="#0E2A47" />
      <text
        x="80"
        y="22"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="14"
        fontWeight="700"
      >
        COASTAL BEND
      </text>
      <text
        x="80"
        y="40"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="var(--font-source-serif), 'Source Serif 4', serif"
        fontSize="11"
        fontWeight="700"
      >
        HOME BUILDERS
      </text>
      <text
        x="80"
        y="62"
        textAnchor="middle"
        fill="#B08D57"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontSize="8"
        letterSpacing="2"
      >
        ASSOCIATION
      </text>
    </svg>
  );
}
