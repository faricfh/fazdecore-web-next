import Image from "next/image";
import type { Testimoni } from "@features/admin/testimoni/types";

interface Props {
  item: Testimoni;
  index?: number;
}

export default function TestimoniCard({ item, index = 0 }: Props) {
  const rating = item.rating ?? 0;
  const initials = (item.nama_klien ?? "?").charAt(0).toUpperCase();

  const formattedDate = item.tanggal_acara
    ? new Date(item.tanggal_acara).toLocaleDateString("id-ID", {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div
      className="group flex flex-col rounded-2xl border border-[#e8ddcc] bg-white shadow-[0_16px_30px_-24px_rgb(80_56_26_/_0.6)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-20px_rgb(80_56_26_/_0.75)]"
      data-aos="fade-up"
      data-aos-delay={index * 120}
    >
      {/* Header: rating + quote icon */}
      <div className="flex items-start justify-between px-6 pt-6">
        {/* Star rating */}
        <div
          className="flex gap-0.5"
          aria-label={`Rating ${rating} dari 5 bintang`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ${i < rating ? "text-[#c0995f]" : "text-[#e4d6c0]"}`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          ))}
        </div>

        {/* Decorative quote icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 shrink-0 text-[#e0cda8] opacity-80"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.78-3 .53-.79 1.23-1.42 2.1-1.89.3-.16.53-.38.69-.64.16-.26.19-.53.1-.8-.1-.27-.27-.45-.5-.56-.24-.1-.5-.1-.76.02-1.3.6-2.38 1.51-3.23 2.72-.84 1.2-1.28 2.52-1.3 3.94-.01 1.04.23 1.94.73 2.7.5.76 1.16 1.34 1.98 1.74.82.4 1.68.56 2.58.49.9-.07 1.7-.38 2.38-.93.68-.55 1.1-1.27 1.27-2.17.03-.17.05-.35.05-.55zM20.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.695-1.327-.824-.56-.127-1.08-.136-1.54-.028-.16-.95.1-1.95.78-3 .53-.79 1.23-1.42 2.1-1.89.3-.16.53-.38.69-.64.16-.26.19-.53.1-.8-.1-.27-.27-.45-.5-.56-.24-.1-.5-.1-.76.02-1.3.6-2.38 1.51-3.23 2.72-.85 1.2-1.28 2.52-1.3 3.94-.01 1.04.24 1.94.73 2.7.5.76 1.16 1.34 1.98 1.74.82.4 1.68.56 2.58.49.9-.07 1.7-.38 2.38-.93.68-.55 1.1-1.27 1.27-2.17.03-.17.05-.35.05-.55z" />
        </svg>
      </div>

      {/* Pesan */}
      <p className="flex-1 px-6 py-4 text-sm leading-relaxed text-[#6b5c47] italic">
        &ldquo;{item.pesan}&rdquo;
      </p>

      {/* Divider */}
      <div className="mx-6 border-t border-[#f0e8da]" />

      {/* Profil klien */}
      <div className="flex items-center gap-3 px-6 py-4">
        <div className="bg-image-placeholder relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#d5be94]">
          {item.url_foto_klien ? (
            <Image
              src={item.url_foto_klien}
              alt={item.nama_klien ?? "Klien"}
              fill
              style={{ objectFit: "cover" }}
              sizes="44px"
              loading="lazy"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-base font-semibold text-[#b89257]">
              {initials}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-[#4f3d24]">
            {item.nama_klien}
          </h4>
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#9a856b]">
            {item.acara && <span>{item.acara}</span>}
            {item.acara && formattedDate && (
              <span className="text-[#cbbfa8]">·</span>
            )}
            {formattedDate && <span>{formattedDate}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
