/**
 * Real Ocean Glory Homes photography (cached under public/).
 * Path helpers only return local URLs that exist in the manifest.
 */

import localHomesManifest from "../../public/homes/manifest.json";

export const media = {
  hero: {
    local: "/heroes/landing-hero.jpg",
    /** Optional: drop OGH footage at public/heroes/landing-hero.mp4 */
    video: undefined as string | undefined,
    alt: "Ocean Glory Homes custom home exterior",
  },
  cta: {
    /** Distinct from hero exterior - avoid repeating the same house shot */
    src: "/heroes/portfolio-kitchen.jpg",
    alt: "Ocean Glory Homes kitchen interior",
  },
  /** Generated atmospheric section backdrops (low-opacity layers) */
  sectionBg: {
    coast: "/backgrounds/section-coast.jpg",
    texture: "/backgrounds/section-texture.jpg",
    wash: "/backgrounds/section-wash.jpg",
  },
  communities: {
    "rockport-country-club": "/heroes/community-rcc.jpg",
    "daniels-forest": "/heroes/community-daniels.jpg",
    "southwind-harbor": "/heroes/community-southwind.jpg",
    "daryas-estates": "/heroes/community-daryas.jpg",
    "harbor-oaks": "/heroes/community-harbor.jpg",
  } as Record<string, string>,
  portfolio: [
    "/heroes/landing-hero.jpg", // [0] hero only - avoid reusing on CTA/feature
    "/heroes/portfolio-kitchen.jpg",
    "/heroes/portfolio-bath.jpg",
    "/heroes/portfolio-living.jpg",
    "/heroes/portfolio-bedroom.jpg",
    "/heroes/portfolio-dining.jpg",
    "/heroes/portfolio-entry.jpg",
    "/heroes/community-rcc.jpg",
    "/heroes/community-southwind.jpg",
  ],
  /** Prefer non-hero images for section cards */
  fallback: "/heroes/portfolio-living.jpg",
} as const;

const homeLocal = localHomesManifest as Record<string, string>;

/** Local public path for a home primary photo only if cached on disk */
export function localHomeImage(slug: string): string | null {
  const p = homeLocal[slug];
  return p && p.length > 0 ? p : null;
}

/**
 * Primary image for cards/detail.
 * Prefer local cache (survives OGH CDN captcha). Remote only if no local file.
 * Never invent a /homes/ path that is missing from the manifest.
 */
export function primaryHomeImage(
  slug: string,
  remoteImages: string[] = [],
): string {
  const local = localHomeImage(slug);
  if (local) return local;
  if (remoteImages[0]) return remoteImages[0];
  return media.fallback;
}

export function communityImage(slug: string): string {
  return media.communities[slug] ?? media.fallback;
}

export function hasLocalHomeImage(slug: string): boolean {
  return localHomeImage(slug) != null;
}
