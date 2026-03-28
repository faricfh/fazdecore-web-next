import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import TestimoniCard from "@/features/main/testimoni/components/TestimoniCard";
import Link from "next/link";

export default async function TestimoniSection() {
  const { data: listTestimoni } = await TestimoniService.getListTestimoni({
    is_published: 1,
    is_featured: 1,
    sort: "-created_at",
    perPage: 6,
  });

  if (!listTestimoni || listTestimoni.length === 0) return null;

  return (
    <section className="container-section py-10 md:py-12">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="section-kicker mb-2">Ulasan Klien</p>
          <h2 className="section-title text-3xl md:text-4xl">Apa Kata Klien FazDecore</h2>
          <p className="mt-3 max-w-2xl text-sm text-[#7a6c5a] md:text-base">
            Review jujur dari klien yang sudah menggunakan layanan dekorasi kami untuk acara penting mereka.
          </p>
        </div>
        <Link href="/testimoni" className="btn-outline shrink-0">
          Lihat Semua
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listTestimoni.map((item, index) => (
          <TestimoniCard key={item.id ?? index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
