import Link from "next/link";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import KategoriItem from "../common/KategoriItem";

export default async function KategoriSection() {
  const { data: listKategori } = await KategoriService.getListKategori({
    perPage: 4,
  });

  return (
    <div className="px-6 lg:px-12 py-10">
      <div className="flex items-end justify-between mb-4">
        <div className="text-3xl lg:text-4xl font-semibold">
          <span className="text-gold">Kategori</span>{" "}
          <span className="text-white">Pilihan</span>
        </div>
        <Link
          href={"/kategori"}
          className="text-gold font-semibold text-sm lg:text-lg hover:text-white transition duration-300"
        >
          Lihat Semua
        </Link>
      </div>
      <div className="w-1/4 border-t-2 border-gold mb-6"></div>
      <p className="text-sm text-light-gray lg:text-base mb-8">
        Temukan berbagai kategori dekorasi yang kami tawarkan. Klik kategori di
        bawah ini untuk menjelajahi lebih lanjut.
      </p>

      {/* Grid Kategori */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {listKategori &&
          listKategori.map((kategori, index) => {
            return <KategoriItem key={index} kategori={kategori} />;
          })}
      </div>
    </div>
  );
}
