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
      aria-label={`Lihat detail dekorasi ${produk.nama}`}
      className="block relative rounded-xl overflow-hidden group cursor-pointer border border-white/10 transition duration-300 hover:-translate-y-1"
    >
      {/* Gambar Produk */}
      <div className="relative w-full aspect-[3/4] overflow-hidden">
        <Image
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          src={produk.url_gambar!}
          alt={`Gambar ${produk.nama}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {/* Overlay Gradien */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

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
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm border border-white/10 text-white px-3 py-1 rounded-full text-xs sm:text-sm">
        {produk.nama_kategori || "Tanpa Kategori"}
      </div>

      {/* Tombol Lihat Detail */}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 transform translate-y-full transition duration-300 delay-75 ease-in-out group-hover:translate-y-0">
        <div className="inline-block px-4 sm:px-5 py-2 text-sm sm:text-base bg-gold text-white rounded-full shadow-[var(--shadow-elevated)]">
          Lihat Detail
        </div>
      </div>
    </Link>
  );
}
