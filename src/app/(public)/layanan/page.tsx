import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";
import ProfessionalServiceJsonLd from "@/features/public/seo/components/ProfessionalServiceJsonLd";
import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import LayananHero from "@/features/public/layanan/components/LayananHero";
import LayananList from "@/features/public/layanan/components/LayananList";
import ProsesKerja from "@/features/public/layanan/components/ProsesKerja";
import AreaPelayanan from "@/features/public/layanan/components/AreaPelayanan";
import CTASection from "@/components/public-ui/CTASection";;

const PAGE_TITLE = "Layanan Dekorasi Bandung untuk Semua Acara | FazDecore";
const PAGE_DESCRIPTION =
  "FazDecore melayani jasa dekorasi di Bandung dan sekitarnya. Dari konsultasi sampai hari H, kami temani keluarga Anda merayakan setiap momen spesial.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "jasa dekorasi bandung",
    "layanan dekorasi bandung",
    "dekorasi acara keluarga bandung",
    "vendor dekorasi bandung",
    "sewa dekorasi bandung",
    "dekorasi acara bandung",
    "dekorasi ulang tahun bandung",
    "dekorasi aqiqah bandung",
    "dekorasi khitanan bandung",
  ],
  alternates: {
    canonical: ABSOLUTE_URL("/layanan"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/layanan"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "FazDecore - Jasa Dekorasi Bandung untuk Semua Acara",
      },
    ],
  },
};

export default function LayananPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Layanan", url: ABSOLUTE_URL("/layanan") },
        ]}
      />
      <ProfessionalServiceJsonLd />

      <LayananHero />
      <LayananList />
      <ProsesKerja />
      <AreaPelayanan />

      <CTASection
        title="Tertarik dengan Layanan Kami?"
        subtitle="Konsultasi gratis, kami datang survei lokasi, dan dekorasi disesuaikan dengan keinginan Anda"
      />
    </>
  );
}
