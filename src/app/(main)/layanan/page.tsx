import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";
import ProfessionalServiceJsonLd from "@/features/main/seo/components/ProfessionalServiceJsonLd";
import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import LayananHero from "@/features/main/layanan/components/LayananHero";
import LayananList from "@/features/main/layanan/components/LayananList";
import ProsesKerja from "@/features/main/layanan/components/ProsesKerja";
import AreaPelayanan from "@/features/main/layanan/components/AreaPelayanan";
import CTASection from "@/components/public-ui/CTASection";;

const PAGE_TITLE = "Jasa Layanan Dekorasi Murah Bandung untuk Semua Acara — FazDecore";
const PAGE_DESCRIPTION =
  "Fazdecore menyediakan jasa layanan dekorasi murah Bandung untuk akad nikah, ulang tahun, khitanan, aqiqah, launching bisnis, dan berbagai acara spesial lainnya.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "jasa layanan dekorasi murah bandung",
    "jasa dekorasi murah bandung",
    "layanan dekorasi bandung",
    "dekorasi murah bandung",
    "vendor dekorasi bandung",
    "dekorasi acara bandung",
    "dekorasi elegan bandung",
    "sewa dekorasi bandung",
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
        alt: "Fazdecore - Jasa Layanan Dekorasi Murah Bandung",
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
