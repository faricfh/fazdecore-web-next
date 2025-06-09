import { Kategori } from "@/types/kategori";
import Image from "next/image";
import Link from "next/link";

export interface KategoriItemProps {
  kategori: Kategori;
}

export default function KategoriItem({ kategori }: KategoriItemProps) {
  return (
    <Link
      className="relative bg-gray-200 rounded-lg overflow-hidden cursor-pointer group transition-transform duration-300"
      href={`/dekorasi?id_kategori=${kategori.id}`}
    >
      <Image
        width={300}
        height={300}
        src={kategori.url_gambar!}
        alt={kategori.nama!}
        className="w-full h-72 object-cover rounded-lg transition-opacity duration-300 group-hover:opacity-70"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
        <div className="bg-black bg-opacity-50 rounded-lg p-2">
          <h4 className="text-xl lg:text-2xl font-semibold text-white shadow-md">
            {kategori.nama}
          </h4>
        </div>
      </div>
    </Link>
  );
}