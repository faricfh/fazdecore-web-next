import GaleriSection from "@/components/sections/GaleriSection";
import HeroSection from "@/components/sections/HeroSection";
import KategoriSection from "@/components/sections/KategoriSection";
import SliderProdukPopuler from "@/components/sections/SliderProdukPopuler";
import SliderProdukTerbaru from "@/components/sections/SliderProdukTerbaru";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fazdecore - Beranda",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <SliderProdukTerbaru />
      <SliderProdukPopuler />
      <KategoriSection />
      <GaleriSection />
      {/* Tambah Testimoni */}
      {/* Map */}
    </>
  );
}
