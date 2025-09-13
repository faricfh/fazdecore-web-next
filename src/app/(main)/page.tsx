import CTASection from "@/features/main/home/components/CTASection";
import GaleriSection from "@/features/main/home/components/GaleriSection";
import HeroSection from "@/features/main/home/components/HeroSection";
import KategoriSection from "@/features/main/home/components/KategoriSection";
import SliderProdukPopuler from "@/features/main/home/components/SliderProdukPopuler";
import SliderProdukTerbaru from "@/features/main/home/components/SliderProdukTerbaru";
import TestimoniSection from "@/features/main/home/components/TestimoniSection";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function Home() {
  return (
    <>
      <Script
        id="jsonld-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Fazdecore",
            url: "https://fazdecore.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://fazdecore.com/?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <Script
        id="jsonld-localbusiness"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Fazdecore",
            url: "https://fazdecore.com",
            description:
              "Layanan dekorasi profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
            logo: "https://fazdecore.com/images/logo/logo-square.png",
            areaServed: "ID",
            inLanguage: "id-ID",
            sameAs: [],
          }),
        }}
      />
      <HeroSection />
      <SliderProdukTerbaru />
      <SliderProdukPopuler />
      <KategoriSection />
      <GaleriSection />
      <TestimoniSection />
      <CTASection />
    </>
  );
}
