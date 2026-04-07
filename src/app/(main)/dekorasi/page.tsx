import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import CTASection from "@/components/public-ui/CTASection";
import KatalogGrid from "@/features/main/dekorasi/components/KatalogGrid";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Katalog Dekorasi Bandung — Murah & Elegan";
const PAGE_DESCRIPTION =
  "Lihat katalog lengkap dekorasi FazDecore di Bandung. Tersedia dekorasi akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya dengan harga terjangkau.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "katalog dekorasi bandung",
    "dekorasi murah bandung",
    "dekorasi akad nikah bandung",
    "dekorasi ulang tahun bandung",
    "dekorasi khitanan bandung",
    "dekorasi aqiqah bandung",
    "dekorasi acara bandung",
    "jasa dekorasi bandung",
    "sewa dekorasi bandung",
    "dekorasi murah",
    "dekorasi elegan bandung",
    "vendor dekorasi bandung",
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
        title="Tidak Menemukan yang Dicari?"
        subtitle="Konsultasikan kebutuhan khusus Anda — kami bisa custom sesuai tema apapun"
        buttonLabel="Konsultasi Gratis"
      />
    </>
  );
}
