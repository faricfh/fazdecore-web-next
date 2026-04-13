import { SectionTag } from "@/components/public-ui/SectionTag"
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
}

export default function ProdukGrid({
  title, tag, items, linkHref = '/dekorasi', tinted,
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
        {items.map(item => <ProdukCard key={item.id} item={item} />)}
      </div>
    </section>
  )
}