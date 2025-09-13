import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fazdecore.com/",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://fazdecore.com/dekorasi",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://fazdecore.com/kategori",
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}

