import CTASection from "@/features/main/home/components/CTASection";
import FAQSection from "@/features/main/home/components/FAQSection";
import GaleriSection from "@/features/main/home/components/GaleriSection";
import HeroSection from "@/features/main/home/components/HeroSection";
import KategoriSection from "@/features/main/home/components/KategoriSection";
import SeoContentSection from "@/features/main/home/components/SeoContentSection";
import SliderProdukPopuler from "@/features/main/home/components/SliderProdukPopuler";
import SliderProdukTerbaru from "@/features/main/home/components/SliderProdukTerbaru";
import TestimoniSection from "@/features/main/home/components/TestimoniSection";
import FaqJsonLd from "@/features/main/seo/components/FaqJsonLd";
import ProfessionalServiceJsonLd from "@/features/main/seo/components/ProfessionalServiceJsonLd";
import WebSiteJsonLd from "@/features/main/seo/components/WebSiteJsonLd";
import { Metadata } from "next";

const PAGE_TITLE = "Jasa Dekorasi Bandung Murah dan Bagus";
const PAGE_DESCRIPTION =
  "Fazdecore menawarkan layanan dekorasi murah di Bandung untuk akad nikah, ulang tahun, khitanan, aqiqah, dan berbagai acara spesial lainnya.";
const PAGE_KEYWORDS = [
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
  },
};

export default function Home() {
  return (
    <>
      <WebSiteJsonLd />
      <ProfessionalServiceJsonLd />
      <FaqJsonLd />
      <HeroSection />
      <SliderProdukTerbaru />
      <SliderProdukPopuler />
      <KategoriSection />
      <GaleriSection />
      <SeoContentSection />
      <FAQSection />
      <TestimoniSection />
      <CTASection />
    </>
  );
}
