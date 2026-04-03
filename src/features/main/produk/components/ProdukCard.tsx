import { Produk } from "@/types/produk";
import { formatRupiah } from "@/utils/currency";
import Link from "next/link";

export default function ProdukCard({ item }: { item: Produk }) {
  return (
    <Link href={`/dekorasi/${item.id}`} className="fd-produk-card">
      <div className="fd-produk-card__img fd-img-placeholder">
        <span className="fd-img-placeholder__icon">💐</span>
      </div>
      <p className="fd-produk-card__name">{item.nama}</p>
      <p className="fd-produk-card__price">Mulai {formatRupiah(item.harga ?? 0)}</p>
    </Link>
  )
}