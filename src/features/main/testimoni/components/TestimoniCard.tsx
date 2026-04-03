import { formatDateIndo } from "@/utils/formatDateIndo";
import type { Testimoni } from "@features/admin/testimoni/types";

interface Props {
  item: Testimoni;
}

export default function TestimoniCard({ item }: Props) {
  return (
    <div className="fd-testi-card">
      <div className="fd-testi-card__stars">
        {'★'.repeat(item.rating ?? 0)}
        {'☆'.repeat(5 - (item.rating ?? 0))}
      </div>
      <p className="fd-testi-card__text">"{item.pesan}"</p>
      <div className="fd-testi-card__name">{item.nama_klien}</div>
      <div className="fd-testi-card__role">
        {item.acara}{item.tanggal_acara ? ` · ${formatDateIndo(item.tanggal_acara)}` : ''}
      </div>
    </div>
  )
}
