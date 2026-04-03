import Link from "next/link";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import KategoriItem from "../../kategori/components/KategoriItem";

export default async function KategoriSection_2() {
  const { data: listKategori } = await KategoriService.getListKategori({
    perPage: 4,
  });

  return (
    <section className="container-section py-10 md:py-12">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="section-kicker mb-2">Kategori Acara</p>
          <h2 className="section-title text-3xl md:text-4xl">Pilih Tema Dekorasi Sesuai Kebutuhan</h2>
        </div>
        <Link href="/kategori" className="btn-outline px-4 py-2 text-xs sm:text-sm">
          Lihat Semua
        </Link>
      </div>

      <p className="mb-7 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
        Mulai dari akad, tunangan, ulang tahun, hingga event perusahaan. Semua kategori disusun agar Anda lebih cepat
        menemukan konsep yang paling cocok.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {listKategori?.map((kategori, index) => (
          <KategoriItem key={index} kategori={kategori} />
        ))}
      </div>
    </section>
  );
}
