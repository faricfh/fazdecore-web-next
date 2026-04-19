import FAQSection from "@/features/public/home/components/FAQSection";
// import GaleriSection from "@/features/public/home/components/GaleriSection";
import HeroSection from "@/features/public/home/components/HeroSection";
import KategoriSection from "@/features/public/home/components/KategoriSection";
import TestimoniSection from "@/features/public/home/components/TestimoniSection";
import FaqJsonLd from "@/features/public/seo/components/FaqJsonLd";
import ProfessionalServiceJsonLd from "@/features/public/seo/components/ProfessionalServiceJsonLd";
import WebSiteJsonLd from "@/features/public/seo/components/WebSiteJsonLd";
import ServiceCatalogJsonLd from "@/features/public/seo/components/ServiceCatalogJsonLd";
import { Metadata } from "next";
import { SITE_LOGO } from "@/constants/site";
import JadwalSection from "@/features/public/home/components/JadwalSection";
import StripSection from "@/features/public/home/components/StripSection";
import ProdukPopulerSection from "@/features/public/home/components/ProdukPopulerSection";
import ProdukTerbaruSection from "@/features/public/home/components/ProdukTerbaruSection";
import CTASection from "@/components/public-ui/CTASection";

const PAGE_TITLE = "Jasa Dekorasi Bandung untuk Acara Keluarga | FazDecore";
const PAGE_DESCRIPTION =
  "FazDecore hadirkan dekorasi cantik Bandung untuk ulang tahun, aqiqah, khitanan, dan pernikahan. Harga bersahabat, hasil sesuai harapan keluarga Anda.";
const PAGE_KEYWORDS = [
  "jasa dekorasi bandung",
  "dekorasi acara keluarga bandung",
  "dekorasi ulang tahun anak bandung",
  "dekorasi aqiqah bandung",
  "dekorasi khitanan bandung",
  "dekorasi bandung",
  "layanan dekorasi bandung",
  "sewa dekorasi bandung",
  "vendor dekorasi bandung",
  "dekorasi acara bandung",
  "dekorasi ulang tahun bandung",
  "dekorasi pernikahan bandung",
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
        alt: "FazDecore - Jasa Dekorasi Bandung untuk Acara Keluarga",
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
      <StripSection />
      <KategoriSection />
      <ProdukPopulerSection />
      <ProdukTerbaruSection />
      {/* <GaleriSection /> */}
      <TestimoniSection />
      <JadwalSection />
      <FAQSection />
      <CTASection
        title="Yuk, Mulai Rencanakan Acara Keluarga Anda"
        subtitle="Konsultasi gratis, kami datang survei lokasi, dan dekorasi disesuaikan dengan keinginan Anda"
      />
    </>
  );
}