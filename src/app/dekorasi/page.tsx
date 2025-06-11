import FilterDekorasi from "@/components/common/FilterDekorasi";
import KategoriService from "@/services/KategoriService";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "FazDecore - Dekorasi",
};

export default async function Dekorasi() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <div className="px-6 lg:px-12 py-10">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8">
          Temukan <span className="text-gold">Dekorasi</span> Kami
        </h1>

        <Suspense fallback={<p>Loading filter...</p>}>
          <FilterDekorasi listKategori={listKategori} />
        </Suspense>

        {/*
        {loading ? (
          <p className="text-center text-white">Memuat data...</p>
        ) : listProduk && listProduk.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {listProduk.map((produk, index) => (
                <ProdukItem key={index} produk={produk} />
              ))}
            </div>

            <Pagination
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={handleChangePage}
            />
          </>
        ) : (
          <p className="text-center text-white">Data tidak ditemukan.</p>
        )} */}
      </div>
    </>
  );
}
