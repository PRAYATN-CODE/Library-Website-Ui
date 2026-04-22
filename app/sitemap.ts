import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://unilib.edu";
  const now  = new Date();

  return [
    {
      url:             `${base}/`,
      lastModified:    now,
      changeFrequency: "weekly",
      priority:        1.0,
    },
    {
      url:             `${base}/catalog`,
      lastModified:    now,
      changeFrequency: "daily",
      priority:        0.9,
    },
    {
      url:             `${base}/catalog?subject=Engineering`,
      lastModified:    now,
      changeFrequency: "daily",
      priority:        0.7,
    },
    {
      url:             `${base}/catalog?subject=Sciences`,
      lastModified:    now,
      changeFrequency: "daily",
      priority:        0.7,
    },
    {
      url:             `${base}/catalog?subject=Literature`,
      lastModified:    now,
      changeFrequency: "daily",
      priority:        0.7,
    },
    {
      url:             `${base}/catalog?subject=Law`,
      lastModified:    now,
      changeFrequency: "daily",
      priority:        0.7,
    },
  ];
}
