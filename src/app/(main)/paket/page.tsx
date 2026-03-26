import PaketService from "@features/admin/paket/api/paket.service";
import PaketCard from "@/features/main/paket/components/PaketCard";
import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Paket Dekorasi Bandung — FazDecore",
  description:
    "Pilih paket dekorasi lengkap FazDecore di Bandung. Paket Basic, Silver, hingga Premium untuk segala jenis acara dengan harga terjangkau.",
  alternates: { canonical: ABSOLUTE_URL("/paket") },
  openGraph: {
    title: "Paket Dekorasi Bandung — FazDecore",
    description:
      "Temukan paket dekorasi terbaik FazDecore untuk acara pernikahan, ulang tahun, dan acara spesial lainnya.",
    url: ABSOLUTE_URL("/paket"),
    type: "website",
  },
};

export default async function PaketPage() {
  const { data: listPaket } = await PaketService.getListPaket({
    is_active: 1,
    sort: "urutan",
    perPage: 50,
  });

  return (
    <section className="page-bg container-section py-10 md:py-12">
      <div className="mb-8">
        <p className="section-kicker mb-2">Layanan Bundel</p>
        <h1 className="section-title text-4xl">Paket Dekorasi FazDecore</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
          Paket dekorasi lengkap yang sudah mencakup semua kebutuhan acara Anda. Hubungi kami untuk konsultasi gratis
          dan penawaran terbaik.
        </p>
      </div>

      {listPaket && listPaket.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {listPaket.map((paket, index) => (
            <PaketCard key={paket.id ?? index} paket={paket} index={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e8dece] bg-white py-20 text-center">
          <p className="text-[#a08060]">Belum ada paket tersedia saat ini.</p>
        </div>
      )}
    </section>
  );
}
