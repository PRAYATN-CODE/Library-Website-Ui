import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://unilib.edu";

  return {
    rules: [
      {
        userAgent: "*",
        allow:     ["/", "/catalog"],
        disallow:  ["/api/", "/admin/", "/_next/"],
      },
      {
        // Prevent AI scrapers from hammering the site
        userAgent: ["GPTBot", "CCBot", "anthropic-ai", "Google-Extended"],
        disallow:  "/",
      },
    ],
    sitemap:  `${base}/sitemap.xml`,
    host:     base,
  };
}
