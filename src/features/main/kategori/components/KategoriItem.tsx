import { Kategori } from "@/types/kategori";
import Image from "next/image";
import Link from "next/link";

export interface KategoriItemProps {
  kategori: Kategori;
}

export default function KategoriItem({ kategori }: KategoriItemProps) {
  return (
    <Link
      href={`/dekorasi?kategori=${kategori.slug}`}
      aria-label={`Lihat kategori ${kategori.nama}`}
      className="group relative aspect-[6/5] overflow-hidden rounded-2xl border border-[#e8dece] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_-22px_rgb(78_56_28_/_0.75)]"
    >
      <Image
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        src={kategori.url_gambar!}
        alt={kategori.nama!}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#21170b]/65 via-[#21170b]/20 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/88 px-3 py-2 text-center backdrop-blur-sm">
        <h3 className="text-base font-semibold text-[#4d3a22] md:text-lg">{kategori.nama}</h3>
      </div>
    </Link>
  );
}
