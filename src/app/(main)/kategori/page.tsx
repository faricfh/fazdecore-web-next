import KategoriItem from "@/components/common/KategoriItem";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kategori",
};

export default async function Kategori() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <div className="px-6 lg:px-12 py-10">
        {/* Judul Halaman */}
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8">
          <span className="text-gold">Kategori</span> yang Tersedia
        </h1>

        {/* Daftar Kategori */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {listKategori.map((kategori, index) => {
            return <KategoriItem key={index} kategori={kategori} />;
          })}
        </div>
      </div>
    </>
  );
}
