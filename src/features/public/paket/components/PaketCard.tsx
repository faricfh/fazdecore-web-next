import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/public-ui/Button";
import { cn } from "@/lib/utils";
import { Paket } from "@/features/admin/paket/types";
import { formatRupiah } from "@/utils/currency";

export default function PaketCard({ item }: { item: Paket }) {
  return (
    <Link href={`/paket/${item.slug}`} className={cn(
      'fd-paket-card',
      item.is_featured && 'fd-paket-card--featured'
    )}>
      {/* Gambar */}
      <div className="fd-paket-card__img">
        {item.url_gambar ? (
          <Image
            src={item.url_gambar}
            alt={"Gambar paket " + item.nama}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
            <span className="fd-img-placeholder__icon">💐</span>
          </div>
        )}
        {item.is_featured && (
          <span className="fd-paket-card__badge">Populer</span>
        )}
      </div>

      {/* Body */}
      <div className="fd-paket-card__body">
        <p className="fd-paket-card__name">{item.nama}</p>

        {item.deskripsi && (
          <p className="fd-paket-card__desc">{item.deskripsi}</p>
        )}

        {/* Items / Keuntungan */}
        {item.items && item.items.length > 0 && (
          <ul className="fd-paket-card__items">
            {item.items.slice(0, 5).map(f => (
              <li key={f.id} className="fd-paket-card__item">
                <span className="fd-paket-card__check">✦</span>
                {f.nama}
              </li>
            ))}
            {item.items.length > 5 && (
              <li className="fd-paket-card__item-more">
                +{item.items.length - 5} lainnya
              </li>
            )}
          </ul>
        )}

        <div className="fd-paket-card__price-range">
          <span className="fd-paket-card__price-label">Mulai dari</span>
          <span className="fd-paket-card__price">{formatRupiah(item.harga_min!)}</span>
          {item.harga_max && (
            <span className="fd-paket-card__price-max">— {formatRupiah(item.harga_max)}</span>
          )}
        </div>
      </div>

      <div className="fd-paket-card__foot">
        <Button variant="outline" fullWidth>
          Lihat Detail
        </Button>
      </div>
    </Link>
  )
}
