import type { MetadataRoute } from "next";
import { SITE_URL, ABSOLUTE_URL } from "@/constants/site";
import ProdukService from "@features/admin/produk/api/produk.service";

// Revalidate sitemap once per day (ISR). The file is still cached and
// regenerated only after this interval upon the next request.
export const revalidate = 86400; // 24 hours

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/dekorasi`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/kategori`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/faq`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  try {
    const perPage = 100;
    let page = 1;
    let safety = 100; // hard cap to avoid infinite loops

    while (safety-- > 0) {
      const res = await ProdukService.getListProduk({ perPage, page });
      const list = res.data ?? [];

      for (const p of list) {
        if (!p?.slug) continue;
        entries.push({
          url: ABSOLUTE_URL(`/dekorasi/${p.slug}`),
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }

      const cur = res.meta?.current_page ?? page;
      const last = res.meta?.last_page ?? (list.length < perPage ? page : page + 1);
      if (cur >= last) break;
      page++;
    }
  } catch {
    // ignore product failures
  }

  return entries;
}
