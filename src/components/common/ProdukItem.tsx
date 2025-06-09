import { Produk } from "@/types/produk";
import { formatRupiah } from "@/utils/currency";
import Image from "next/image";
import Link from "next/link";

interface ProdukItemProps {
  produk: Produk;
}

export default function ProdukItem({ produk }: ProdukItemProps) {
  return (
    <Link
      href={`/dekorasi/${produk.slug}`}
      className="relative bg-white rounded-lg shadow-lg overflow-hidden group cursor-pointer"
    >
      {/* Gambar Produk */}
      <div className="relative rounded-lg shadow-lg w-full h-96 overflow-hidden">
        <Image
          width={300}
          height={400}
          src={produk.url_gambar!}
          alt={`Gambar ${produk.nama}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Overlay Gradien */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50"></div>
        {/* Nama Produk dan Harga */}
        <div className="absolute bottom-4 left-4 text-white transition-transform duration-300 group-hover:translate-y-[-60px]">
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold">
            {produk.nama}
          </h3>
          <p className="text-md sm:text-lg md:text-xl font-bold">
            {formatRupiah(produk.harga!)}
          </p>
        </div>
      </div>

      {/* Nama Kategori */}
      <div className="absolute top-4 left-4 bg-gold text-white px-3 py-1 rounded-md text-xs sm:text-sm">
        {produk.nama_kategori || "Tanpa Kategori"}
      </div>

      {/* Tombol Lihat Detail */}
      <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">
        <div className="inline-block px-5 py-2 bg-gold text-white rounded-lg shadow-md transform transition-transform duration-300 hover:shadow-lg">
          Lihat Detail
        </div>
      </div>
    </Link>
  );
}
