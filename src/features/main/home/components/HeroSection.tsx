import { Pengaturan } from "@/types/pengaturan";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import HubungiButton from "./HubungiButton";
import Link from "next/link";

export default async function HeroSection() {
  const pengaturan: Pengaturan = await PengaturanService.getDetailPengaturanAll();

  return (
    <section className="container-section pb-8 pt-8 md:pb-12 md:pt-10">
      <div
        className="section-shell relative overflow-hidden px-5 py-12 sm:px-8 md:px-12 md:py-20"
        style={{
          backgroundImage:
            "linear-gradient(100deg, rgba(26,18,10,0.52), rgba(26,18,10,0.2)), url('/images/decor4.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-3xl text-white">
          <p className="section-kicker mb-4 inline-flex items-center gap-2 rounded-full border border-[#f3ddbb]/70 bg-[#2a1b0e]/55 px-4 py-1.5 text-[#ffefcf] shadow-[0_8px_20px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffd89c]" />
            FazDecore Bandung
          </p>
          <h1 className="text-4xl font-semibold leading-[1.16] sm:text-5xl lg:text-6xl">
            {pengaturan?.hero_text || "Dekorasi Elegan untuk Momen Spesial Anda"}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#f2ebe1] sm:text-base">
            {pengaturan?.hero_content ||
              "Wujudkan acara yang berkelas dengan konsep dekorasi personal, tim profesional, dan hasil yang fotogenik untuk setiap momen penting Anda."}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs sm:text-sm">
            <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1">Survey Lokasi</span>
            <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1">Konsultasi Gratis</span>
            <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1">Custom Sesuai Budget</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <HubungiButton className="btn-gold">Hubungi Kami</HubungiButton>
            <Link href="/dekorasi" className="btn-outline border-white/60 bg-white/90 text-[#4f3b24]">
              Lihat Katalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
