import KategoriItem from "@/features/main/kategori/components/KategoriItem";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Kategori Dekorasi Acara Bandung",
  description:
    "Jelajahi kategori dekorasi FazDecore untuk akad, tunangan, ulang tahun, dan berbagai acara spesial di Bandung.",
  alternates: {
    canonical: ABSOLUTE_URL("/kategori"),
  },
  openGraph: {
    title: "Kategori Dekorasi Acara Bandung",
    description:
      "Temukan kategori dekorasi berdasarkan jenis acara agar lebih cepat memilih konsep yang sesuai.",
    url: ABSOLUTE_URL("/kategori"),
    type: "website",
  },
};

export default async function Kategori() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <section className="page-bg container-section py-10 md:py-12">
      <div className="mb-8">
        <p className="section-kicker mb-2">Jelajahi Tema</p>
        <h1 className="section-title text-4xl">Kategori Dekorasi yang Tersedia</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
          Pilih kategori acara untuk menemukan inspirasi dekorasi yang paling relevan dengan momen spesial Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {listKategori.map((kategori, index) => (
          <KategoriItem key={index} kategori={kategori} />
        ))}
      </div>
    </section>
  );
}
