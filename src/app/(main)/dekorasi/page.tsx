import FilterDekorasi from "@/features/main/dekorasi/components/FilterDekorasi";
import GridDekorasi from "@/features/main/dekorasi/components/GridDekorasi";
import { ProdukFilterProvider } from "@/features/main/dekorasi/hooks/useProdukFilter";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dekorasi",
};

export default async function Dekorasi() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <div className="py-12">
        <div className="container-section">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Temukan <span className="heading-gradient">Dekorasi</span> Kami
          </h1>
          <div className="w-24 h-[2px] bg-gold/80 mb-8 rounded-full"></div>

          <Suspense fallback={<p className="text-white">Memuat konten...</p>}>
            <ProdukFilterProvider>
              <FilterDekorasi listKategori={listKategori} />
              <GridDekorasi />
            </ProdukFilterProvider>
          </Suspense>
        </div>
      </div>
    </>
  );
}
