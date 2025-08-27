import FilterDekorasi from "@/components/common/FilterDekorasi";
import GridDekorasi from "@/components/common/GridDekorasi";
import { ProdukFilterProvider } from "@/hooks/useProdukFilter";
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
      <div className="px-6 lg:px-12 py-10">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8">
          Temukan <span className="text-gold">Dekorasi</span> Kami
        </h1>

        <Suspense fallback={<p className="text-white">Memuat konten...</p>}>
          <ProdukFilterProvider>
            <FilterDekorasi listKategori={listKategori} />
            <GridDekorasi />
          </ProdukFilterProvider>
        </Suspense>
      </div>
    </>
  );
}
