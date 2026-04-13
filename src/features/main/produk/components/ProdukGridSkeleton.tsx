import { Skeleton } from '@/components/public-ui/Skeleton'
import { cn } from '@/lib/utils'

interface SkeletonProdukCardProps {
  light?: boolean
}

export function SkeletonProdukCard({ light }: SkeletonProdukCardProps) {
  const S = ({ className }: { className?: string }) => (
    <Skeleton light={light} className={className} />
  )
  return (
    <div>
      <S className="aspect-[3/4] rounded-[2px] mb-3" />
      <S className="h-[18px] w-3/4 mb-2" />
      <S className="h-[13px] w-2/5" />
    </div>
  )
}

export function ProdukGridSkeleton({ tinted }: { tinted?: boolean }) {
  return (
    <section className={cn('fd-section', tinted && 'fd-section--tinted')}>
      <div className="fd-section__header">
        <div>
          <Skeleton className="h-[22px] w-20 mb-3" />
          <Skeleton className="h-9 w-64" />
        </div>
      </div>
      <div className="fd-produk-grid">
        {Array(3).fill(0).map((_, i) => (
          <SkeletonProdukCard key={i} />
        ))}
      </div>
    </section>
  )
}
