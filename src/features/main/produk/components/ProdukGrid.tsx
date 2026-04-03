import { SectionTag } from "@/components/public-ui/SectionTag"
import { SkeletonProdukCard } from "@/components/public-ui/Skeleton"
import { Produk } from "@/types/produk"
import Link from "next/link"
import ProdukCard from "./ProdukCard"
import { cn } from "@/lib/utils"

interface ProdukGridProps {
  title: React.ReactNode
  tag: string
  items: Produk[]
  linkHref?: string
  tinted?: boolean
  isLoading?: boolean
}

export default function ProdukGrid({
  title, tag, items, linkHref = '/dekorasi', tinted, isLoading,
}: ProdukGridProps) {
  return (
    <section className={cn('fd-section', tinted && 'fd-section--tinted')}>
      <div className="fd-section__header">
        <div>
          <SectionTag>{tag}</SectionTag>
          <h2 className="heading-display" style={{ fontSize: '2.25rem' }}>
            {title}
          </h2>
        </div>
        <Link href={linkHref} className="fd-section__link">
          Lihat Semua →
        </Link>
      </div>

      <div className="fd-produk-grid">
        {isLoading
          ? Array(3).fill(0).map((_, i) => <SkeletonProdukCard key={i} light />)
          : items.map(item => <ProdukCard key={item.id} item={item} />)
        }
      </div>
    </section>
  )
}