import { formatDateIndo } from "@/utils/formatDateIndo";
import type { Testimoni } from "@features/admin/testimoni/types";

interface Props {
  item: Testimoni;
  variant?: "testi" | "tp",
}

export default function TestimoniCard({ item, variant = "testi" }: Props) {

  const isTesti = variant === "testi";
  const base = isTesti ? "fd-testi-card" : "fd-tp-card";

  return (
    <div className={`${base}`}>
      <div className={`${base}__stars`}>
        {'★'.repeat(item.rating ?? 0)}
        {'☆'.repeat(5 - (item.rating ?? 0))}
      </div>
      <p className={`${base}__text`}>{"\""}{item.pesan}{"\""}</p>
      <div className={`${base}__name`}>{item.nama_klien}</div>
      <div className={`${base}__role`}>
        {item.acara}{item.tanggal_acara ? ` · ${formatDateIndo(item.tanggal_acara)}` : ''}
      </div>
    </div>
  )
}
