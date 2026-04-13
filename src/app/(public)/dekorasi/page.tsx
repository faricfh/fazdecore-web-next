import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import CTASection from "@/components/public-ui/CTASection";
import KatalogGrid from "@/features/public/dekorasi/components/KatalogGrid";
import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Katalog Dekorasi Bandung untuk Semua Acara | FazDecore";
const PAGE_DESCRIPTION =
  "Jelajahi katalog dekorasi FazDecore Bandung. Tersedia pilihan untuk ulang tahun, aqiqah, khitanan, akad nikah, dan momen spesial keluarga lainnya.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "katalog dekorasi bandung",
    "jasa dekorasi bandung",
    "dekorasi ulang tahun anak bandung",
    "dekorasi aqiqah bandung",
    "dekorasi khitanan bandung",
    "dekorasi akad nikah bandung",
    "dekorasi acara keluarga bandung",
    "dekorasi acara bandung",
    "sewa dekorasi bandung",
    "vendor dekorasi bandung",
    "dekorasi bandung",
  ],
  alternates: {
    canonical: ABSOLUTE_URL("/dekorasi"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/dekorasi"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "Katalog Dekorasi FazDecore Bandung",
      },
    ],
  },
};

export default async function DekorasiPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; page?: string }>;
}) {
  const { kategori, page } = await searchParams;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Katalog Dekorasi", url: ABSOLUTE_URL("/dekorasi") },
        ]}
      />
      <PageHero
        tag="Katalog Lengkap"
        title={<>Temukan Dekorasi <em className="italic text-fd-gold">Sesuai</em> Kebutuhan</>}
        subtitle="Gunakan filter kategori untuk menemukan paket dekorasi yang tepat untuk acara Anda."
      />
      <KatalogGrid
        kategori={kategori ?? "semua"}
        page={Number(page) || 1}
      />
      <CTASection
        title="Punya Tema Sendiri di Pikiran?"
        subtitle="Ceritakan ke kami dan FazDecore bantu wujudkan sesuai keinginan keluarga Anda"
      />
    </>
  );
}
