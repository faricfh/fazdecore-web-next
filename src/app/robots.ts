import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/dekorasi", "/kategori"],
      disallow: ["/admin", "/login"],
    },
    sitemap: "https://fazdecore.com/sitemap.xml",
    host: "https://fazdecore.com",
  };
}

