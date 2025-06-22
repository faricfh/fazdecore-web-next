import { Kategori } from "@/types/kategori";
import Image from "next/image";
import Link from "next/link";

export interface KategoriItemProps {
  kategori: Kategori;
}

export default function KategoriItem({ kategori }: KategoriItemProps) {
  return (
    <Link
      href={`/dekorasi?id_kategori=${kategori.id}`}
      className="relative group rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02]"
    >
      <Image
        width={300}
        height={300}
        src={kategori.url_gambar!}
        alt={kategori.nama!}
        className="w-full h-72 object-cover transition-opacity duration-300 group-hover:opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
      <div className="absolute bottom-0 w-full p-4">
        <div className="bg-black/40 backdrop-blur-sm rounded-md p-2">
          <h4 className="text-white text-lg lg:text-xl font-semibold text-center drop-shadow-md">
            {kategori.nama}
          </h4>
        </div>
      </div>
    </Link>
  );
}
