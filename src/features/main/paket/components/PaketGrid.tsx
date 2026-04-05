import { paketDummy } from "../lib/data"
import PaketCard from "./PaketCard"
import PaketCardSkeleton from "./PaketCardSkeleton"

interface PaketGridProps {
  isLoading?: boolean
}

export default function PaketGrid({ isLoading }: PaketGridProps) {
  return (
    <section className="fd-section">
      <div className="fd-paket-grid">
        {isLoading
          ? Array(3).fill(0).map((_, i) => <PaketCardSkeleton key={i} light />)
          : paketDummy.map(item => <PaketCard key={item.id} item={item} />)
        }
      </div>
      <p className="fd-paket-grid__note">
        Semua paket dapat dikustomisasi · Harga menyesuaikan kebutuhan venue · Konsultasi gratis
      </p>
    </section>
  )
}
