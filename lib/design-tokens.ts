/**
 * Ocean Glory Homes brand design tokens.
 *
 * Single source of truth for the IA-extracted palette + two-font system.
 * Mirrored as CSS variables in app/globals.css :root.
 *
 * Slice 1 only ships the tokens. Tailwind v4 picks these up via the
 * @theme inline block in globals.css so utility classes like
 * `bg-primary` / `text-ink` / `font-display` resolve to the right values.
 */

export const brand = {
  colors: {
    primary: "#0E2A47", // deep navy
    secondary: "#FAF7F2", // warm off-white
    accent: "#B08D57", // brass / muted gold
    sand: {
      50: "#F5EFE6",
      100: "#E8DFD0",
      200: "#D4C5A9",
    },
    ink: "#0E1116", // near-black body text
  },
  fonts: {
    display: "var(--font-display)", // Source Serif 4 Medium 500 + opsz display
    body: "var(--font-body)", // Manrope Regular 400
  },
} as const;

export type BrandTokens = typeof brand;

export default brand;
