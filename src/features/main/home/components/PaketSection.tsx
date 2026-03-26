import Link from "next/link";
import PaketService from "@features/admin/paket/api/paket.service";
import PaketCard from "@/features/main/paket/components/PaketCard";

export default async function PaketSection() {
  const { data: listPaket } = await PaketService.getListPaket({
    is_active: 1,
    is_featured: 1,
    sort: "urutan",
    perPage: 3,
  });

  if (!listPaket || listPaket.length === 0) return null;

  return (
    <section className="container-section py-10 md:py-12">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="section-kicker mb-2">Layanan Bundel</p>
          <h2 className="section-title text-3xl md:text-4xl">Paket Dekorasi Terbaik</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
            Pilih paket dekorasi lengkap yang sudah mencakup semua kebutuhan acara Anda dengan harga terjangkau.
          </p>
        </div>
        <Link href="/paket" className="btn-outline shrink-0 px-4 py-2 text-xs sm:text-sm">
          Lihat Semua
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listPaket.map((paket, index) => (
          <PaketCard key={paket.id ?? index} paket={paket} index={index} />
        ))}
      </div>
    </section>
  );
}
