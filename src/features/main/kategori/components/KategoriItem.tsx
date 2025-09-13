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
      className="relative group rounded-xl overflow-hidden transition-transform duration-300 hover:scale-[1.02] aspect-6/5 border border-white/10"
    >
      <Image
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        src={kategori.url_gambar!}
        alt={kategori.nama!}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 w-full p-4">
        <div className="bg-black/35 backdrop-blur-sm rounded-md p-2 border border-white/10">
          <h4 className="text-white text-lg lg:text-xl font-semibold text-center drop-shadow">
            {kategori.nama}
          </h4>
        </div>
      </div>
    </Link>
  );
}
