import KategoriItem from "@/features/main/kategori/components/KategoriItem";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kategori",
};

export default async function Kategori() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <div className="py-12">
        <div className="container-section">
          {/* Judul Halaman */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="heading-gradient">Kategori</span> yang Tersedia
          </h1>
          <div className="w-24 h-[2px] bg-gold/80 mb-8 rounded-full"></div>

          {/* Daftar Kategori */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {listKategori.map((kategori, index) => {
              return <KategoriItem key={index} kategori={kategori} />;
            })}
          </div>
        </div>
      </div>
    </>
  );
}
