import CTASection from "@/features/main/home/components/CTASection";
import FAQSection from "@/features/main/home/components/FAQSection";
import GaleriSection from "@/features/main/home/components/GaleriSection";
import HeroSection from "@/features/main/home/components/HeroSection";
import JadwalSection from "@/features/main/home/components/JadwalSection";
import KategoriSection from "@/features/main/home/components/KategoriSection";
import PaketSection from "@/features/main/home/components/PaketSection";
import SeoContentSection from "@/features/main/home/components/SeoContentSection";
import SliderProdukPopuler from "@/features/main/home/components/SliderProdukPopuler";
import SliderProdukTerbaru from "@/features/main/home/components/SliderProdukTerbaru";
import TestimoniSection from "@/features/main/home/components/TestimoniSection";
import FaqJsonLd from "@/features/main/seo/components/FaqJsonLd";
import ProfessionalServiceJsonLd from "@/features/main/seo/components/ProfessionalServiceJsonLd";
import WebSiteJsonLd from "@/features/main/seo/components/WebSiteJsonLd";
import ServiceCatalogJsonLd from "@/features/main/seo/components/ServiceCatalogJsonLd";
import { Metadata } from "next";
import { SITE_LOGO } from "@/constants/site";

const PAGE_TITLE = "Jasa Layanan Dekorasi Murah Bandung untuk Semua Acara";
const PAGE_DESCRIPTION =
  "Fazdecore menawarkan jasa layanan dekorasi murah Bandung untuk akad nikah, ulang tahun, khitanan, aqiqah, launching bisnis, dan berbagai acara spesial lainnya.";
const PAGE_KEYWORDS = [
  "jasa layanan dekorasi murah bandung",
  "jasa dekorasi murah bandung",
  "layanan dekorasi murah bandung",
  "dekorasi bandung",
  "dekorasi murah bandung",
  "layanan dekorasi bandung",
  "layanan dekorasi murah",
  "dekorasi bagus",
  "sewa dekorasi bandung",
  "vendor dekorasi bandung",
  "dekorasi rumah bandung",
  "dekorasi acara bandung",
  "dekorasi elegan bandung",
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: PAGE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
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

export default function Home() {
  return (
    <>
      <WebSiteJsonLd />
      <ProfessionalServiceJsonLd />
      <ServiceCatalogJsonLd />
      <FaqJsonLd />

      <HeroSection />

      <div className="home-bg-katalog">
        <KategoriSection />
        <SliderProdukPopuler />
        <SliderProdukTerbaru />
      </div>

      {/* Paket Dekorasi */}
      <div className="home-bg-paket">
        <PaketSection />
      </div>

      <div className="home-bg-trust">
        <GaleriSection />
        <TestimoniSection />
        <FAQSection />
      </div>

      {/* Cek Ketersediaan Jadwal */}
      <div className="home-bg-jadwal">
        <JadwalSection />
      </div>

      <div className="home-bg-closing">
        <SeoContentSection />
        <CTASection />
      </div>
    </>
  );
}
