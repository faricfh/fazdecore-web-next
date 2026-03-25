import Image from "next/image";
import Link from "next/link";
import { formatRupiah } from "@/utils/currency";
import type { Paket } from "@features/admin/paket/types";
import HubungiButton from "@/features/main/home/components/HubungiButton";

interface Props {
  paket: Paket;
  index?: number;
}

export default function PaketCard({ paket, index = 0 }: Props) {
  const hasHarga = paket.harga_min != null || paket.harga_max != null;

  return (
    <div
      className="group flex flex-col rounded-2xl border border-[#e8dece] bg-white shadow-[0_16px_30px_-24px_rgb(80_56_26_/_0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-20px_rgb(80_56_26_/_0.75)] overflow-hidden"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      {/* Gambar */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5efe3]">
        {paket.url_gambar ? (
          <Image
            src={paket.url_gambar}
            alt={paket.nama ?? "Paket Dekorasi"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 text-[#d5c5aa]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
        {paket.is_featured && (
          <div className="absolute left-4 top-4 rounded-full bg-[#c5a46d] px-3 py-1 text-xs font-semibold text-white shadow">
            Unggulan
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d150c]/30 to-transparent" />
      </div>

      {/* Konten */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-[#4f3b24]">{paket.nama}</h3>

        {hasHarga && (
          <p className="mt-1 text-sm font-semibold text-[#9d7a49]">
            {paket.harga_min != null && paket.harga_max != null
              ? `${formatRupiah(paket.harga_min)} – ${formatRupiah(paket.harga_max)}`
              : paket.harga_min != null
              ? `Mulai ${formatRupiah(paket.harga_min)}`
              : `Hingga ${formatRupiah(paket.harga_max!)}`}
          </p>
        )}

        {paket.deskripsi && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#786b5b]">{paket.deskripsi}</p>
        )}

        {/* Items */}
        {paket.items && paket.items.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {paket.items.slice(0, 4).map((item, i) => (
              <li key={item.id ?? i} className="flex items-start gap-2 text-sm text-[#6b5c47]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#c5a46d]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item.nama}</span>
              </li>
            ))}
            {paket.items.length > 4 && (
              <li className="text-xs text-[#a08060]">+{paket.items.length - 4} item lainnya</li>
            )}
          </ul>
        )}

        {/* Aksi */}
        <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-[#f0e8da]">
          <HubungiButton className="btn-gold flex-1 py-2 text-xs sm:text-sm">
            Pesan Sekarang
          </HubungiButton>
          <Link
            href={`/paket/${paket.slug}`}
            className="btn-outline flex-1 py-2 text-center text-xs sm:text-sm"
          >
            Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
