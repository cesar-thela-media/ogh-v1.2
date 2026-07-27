import type { MetadataRoute } from "next";

const BASE_URL = "https://oceangloryhomes.vercel.app";

const HOME_SLUGS = [
  "10-westpointe",
  "125-sunrise",
  "15-tradewinds",
  "1511-cape-velero",
  "406-copano-ridge",
];

const LOT_SLUGS = ["airline-estate", "rockport-country-club"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now },
    { url: `${BASE_URL}/about`, lastModified: now },
    { url: `${BASE_URL}/contact`, lastModified: now },
    { url: `${BASE_URL}/for-sale`, lastModified: now },
    { url: `${BASE_URL}/homes`, lastModified: now },
    { url: `${BASE_URL}/lots`, lastModified: now },
    { url: `${BASE_URL}/neighborhoods`, lastModified: now },
    { url: `${BASE_URL}/recently-sold`, lastModified: now },
    { url: `${BASE_URL}/es`, lastModified: now },
  ];

  const homeRoutes: MetadataRoute.Sitemap = HOME_SLUGS.map((slug) => ({
    url: `${BASE_URL}/homes/${slug}`,
    lastModified: now,
  }));

  const lotRoutes: MetadataRoute.Sitemap = LOT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/lots/${slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...homeRoutes, ...lotRoutes];
}
