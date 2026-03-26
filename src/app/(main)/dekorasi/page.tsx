import FilterDekorasi from "@/features/main/dekorasi/components/FilterDekorasi";
import GridDekorasi from "@/features/main/dekorasi/components/GridDekorasi";
import { ProdukFilterProvider } from "@/features/main/dekorasi/hooks/useProdukFilter";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";
import { Suspense } from "react";
import { ABSOLUTE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Katalog Dekorasi Bandung",
  description:
    "Lihat katalog dekorasi FazDecore di Bandung. Filter berdasarkan kategori dan harga untuk menemukan paket yang tepat.",
  alternates: {
    canonical: ABSOLUTE_URL("/dekorasi"),
  },
  openGraph: {
    title: "Katalog Dekorasi Bandung",
    description:
      "Jelajahi koleksi dekorasi FazDecore dengan filter kategori dan budget untuk acara spesial Anda.",
    url: ABSOLUTE_URL("/dekorasi"),
    type: "website",
  },
};

export default async function Dekorasi() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <section className="page-bg container-section py-10 md:py-12">
      <div className="mb-8">
        <p className="section-kicker mb-2">Katalog FazDecore</p>
        <h1 className="section-title text-4xl">Temukan Dekorasi Sesuai Budget dan Konsep</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
          Gunakan filter kategori dan harga untuk mempercepat pencarian paket dekorasi yang tepat untuk acara Anda.
        </p>
      </div>

      <Suspense fallback={<p className="text-[#776b5a]">Memuat konten...</p>}>
        <ProdukFilterProvider>
          <FilterDekorasi listKategori={listKategori} />
          <GridDekorasi />
        </ProdukFilterProvider>
      </Suspense>
    </section>
  );
}
