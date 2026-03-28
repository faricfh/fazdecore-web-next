import LayananContentSection from "@/features/main/layanan/components/LayananContentSection";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";
import ProfessionalServiceJsonLd from "@/features/main/seo/components/ProfessionalServiceJsonLd";
import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";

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

      <section className="container-section pt-10 pb-0 md:pt-12">
        <div className="mb-2">
          <p className="section-kicker mb-2">Layanan Kami</p>
          <h1 className="section-title text-4xl">Jasa Dekorasi Profesional Bandung</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
            Semua yang Anda butuhkan untuk acara yang berkesan — mulai dari konsultasi tema,
            pemilihan properti, hingga eksekusi dekorasi di lokasi Anda.
          </p>
        </div>
      </section>

      <LayananContentSection />
    </>
  );
}
