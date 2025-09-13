import CTASection from "@/features/main/home/components/CTASection";
import GaleriSection from "@/features/main/home/components/GaleriSection";
import HeroSection from "@/features/main/home/components/HeroSection";
import KategoriSection from "@/features/main/home/components/KategoriSection";
import SliderProdukPopuler from "@/features/main/home/components/SliderProdukPopuler";
import SliderProdukTerbaru from "@/features/main/home/components/SliderProdukTerbaru";
import TestimoniSection from "@/features/main/home/components/TestimoniSection";
import { Metadata } from "next";
import WebSiteJsonLd from "@/features/main/seo/components/WebSiteJsonLd";
import ProfessionalServiceJsonLd from "@/features/main/seo/components/ProfessionalServiceJsonLd";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function Home() {
  return (
    <>
      <WebSiteJsonLd />
      <ProfessionalServiceJsonLd />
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
