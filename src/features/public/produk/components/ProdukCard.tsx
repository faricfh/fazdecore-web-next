import { Produk } from "@/types/produk";
import { formatRupiah } from "@/utils/currency";
import Image from "next/image";
import Link from "next/link";

export default function ProdukCard({ item }: { item: Produk }) {
  return (
    <Link href={`/dekorasi/${item.slug}`} className="fd-produk-card">
      <div className={`fd-produk-card__img${item.url_gambar ? "" : " fd-img-placeholder"}`}>
        {item.url_gambar ? (
          <Image
            src={item.url_gambar!}
            alt={item.nama ?? "Dekorasi"}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <span className="fd-img-placeholder__icon">💐</span>
        )}
      </div>
      <p className="fd-produk-card__name">{item.nama}</p>
      <p className="fd-produk-card__price">Mulai {formatRupiah(item.harga ?? 0)}</p>
    </Link>
  )
}