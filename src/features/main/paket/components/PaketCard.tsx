import Image from "next/image";
import Link from "next/link";
import { PaketItem } from "../types";
import { Button } from "@/components/public-ui/Button";
import { cn } from "@/lib/utils";

export default function PaketCard({ item }: { item: PaketItem }) {
  return (
    <Link href={`/paket/${item.id}`} className={cn(
      'fd-paket-card',
      item.is_unggulan && 'fd-paket-card--featured'
    )}>
      {/* Gambar */}
      <div className="fd-paket-card__img">
        {item.gambar ? (
          <Image
            src={item.gambar}
            alt={item.nama}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
            <span className="fd-img-placeholder__icon">💐</span>
          </div>
        )}
        {item.is_unggulan && (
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
          <span className="fd-paket-card__price">{item.harga_min_label}</span>
          {item.harga_max && (
            <span className="fd-paket-card__price-max">— {item.harga_max_label}</span>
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
