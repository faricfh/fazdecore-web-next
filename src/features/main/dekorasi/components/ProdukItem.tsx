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
      className="group relative block overflow-hidden rounded-2xl border border-[#e8dece] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_-22px_rgb(78_56_28_/_0.75)]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          src={produk.url_gambar!}
          alt={`Gambar ${produk.nama}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d150c]/70 via-[#1d150c]/20 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/90 p-3 backdrop-blur-sm">
          <h3 className="text-base font-semibold text-[#4f3b24] sm:text-lg">{produk.nama}</h3>
          <p className="mt-1 text-sm font-semibold text-[#8f6f45] sm:text-base">{formatRupiah(produk.harga!)}</p>
        </div>
      </div>

      <div className="absolute left-4 top-4 rounded-full bg-[#fff6ea] px-3 py-1 text-xs font-medium text-[#7c5f39]">
        {produk.nama_kategori || "Tanpa Kategori"}
      </div>
    </Link>
  );
}
