import Image from "next/image";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";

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
      <div className="mb-10 text-center">
        <p className="section-kicker mb-2">Client Stories</p>
        <h2 className="section-title text-3xl md:text-4xl">Apa Kata Klien FazDecore</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#7a6c5a] md:text-base">
          Review jujur dari klien yang sudah menggunakan layanan dekorasi kami untuk acara penting mereka.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listTestimoni.map((item, index) => (
          <div
            key={item.id ?? index}
            className="rounded-2xl border border-[#e8ddcc] bg-white p-6 shadow-[0_16px_30px_-24px_rgb(80_56_26_/_0.7)]"
            data-aos="fade-up"
            data-aos-delay={index * 120}
          >
            <div className="mb-4 flex items-center gap-4">
              <div className="bg-image-placeholder relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#d5be94]">
                {item.url_foto_klien ? (
                  <Image
                    src={item.url_foto_klien}
                    alt={item.nama_klien ?? "Klien"}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="56px"
                    loading="lazy"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-xl font-semibold text-[#b89257]">
                    {(item.nama_klien ?? "?").charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-semibold text-[#4f3d24]">{item.nama_klien}</h4>
                {item.acara && (
                  <p className="text-sm text-[#8f7d64]">{item.acara}</p>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#786b5c]">&ldquo;{item.pesan}&rdquo;</p>

            <div
              className="mt-4 flex gap-1 text-[#c0995f]"
              aria-label={`Rating ${item.rating ?? 0} dari 5 bintang`}
            >
              {Array(item.rating ?? 0)
                .fill(0)
                .map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
                  </svg>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
