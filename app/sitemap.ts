import type { MetadataRoute } from "next";
import { homes } from "@/lib/content/homes";
import { lots } from "@/lib/content/lots";
import { site } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.baseUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/contact",
    "/for-sale",
    "/homes",
    "/lots",
    "/neighborhoods",
    "/recently-sold",
    "/portfolio",
    "/reviews",
    "/community",
    "/news",
    "/privacy",
    "/es",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
  }));

  const homeRoutes: MetadataRoute.Sitemap = homes.map((h) => ({
    url: `${base}/homes/${h.slug}`,
    lastModified: now,
  }));

  const lotRoutes: MetadataRoute.Sitemap = lots.map((l) => ({
    url: `${base}/lots/${l.slug}`,
    lastModified: now,
  }));

  const neighborhoodRoutes: MetadataRoute.Sitemap = lots.map((l) => ({
    url: `${base}/neighborhoods/${l.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...homeRoutes, ...lotRoutes, ...neighborhoodRoutes];
}
