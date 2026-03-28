import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import TestimoniCard from "./TestimoniCard";

export default async function TestimoniGrid() {
  const { data: listTestimoni, meta } = await TestimoniService.getListTestimoni({
    is_published: 1,
    sort: "-created_at",
    perPage: 100,
  });

  if (!listTestimoni || listTestimoni.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e8dece] bg-white py-20 text-center">
        <p className="text-[#a08060]">Belum ada testimoni tersedia saat ini.</p>
      </div>
    );
  }

  const total = meta?.total ?? listTestimoni.length;
  const avgRating =
    listTestimoni.reduce((sum, t) => sum + (t.rating ?? 0), 0) / listTestimoni.length;
  const roundedAvg = Math.round(avgRating * 10) / 10;

  return (
    <>
      {/* Stats bar */}
      <div className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl border border-[#ecdece] bg-[#fdf8f2] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4ead9]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-[#b8874a]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.5 6.5C7.5 8.981 9.519 11 12 11s4.5-2.019 4.5-4.5S14.481 2 12 2 7.5 4.019 7.5 6.5zM20 21h1v-1c0-3.859-3.141-7-7-7h-4c-3.86 0-7 3.141-7 7v1h17z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#9a8570]">Total Ulasan</p>
            <p className="text-sm font-semibold text-[#4f3d24]">{total} Klien</p>
          </div>
        </div>

        <div className="hidden h-8 w-px bg-[#e2d4be] sm:block" aria-hidden="true" />

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4ead9]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-[#c0995f]"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#9a8570]">Rating Rata-rata</p>
            <p className="text-sm font-semibold text-[#4f3d24]">
              {roundedAvg} / 5
            </p>
          </div>
        </div>

        <div className="hidden h-8 w-px bg-[#e2d4be] sm:block" aria-hidden="true" />

        <div className="flex items-center gap-0.5" aria-label={`Rating rata-rata ${roundedAvg} dari 5 bintang`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ${i < Math.round(avgRating) ? "text-[#c0995f]" : "text-[#e4d6c0]"}`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listTestimoni.map((item, index) => (
          <TestimoniCard key={item.id ?? index} item={item} index={index % 6} />
        ))}
      </div>
    </>
  );
}
