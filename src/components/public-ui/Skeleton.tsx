import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  light?: boolean
}

export function Skeleton({ className, light }: SkeletonProps) {
  return (
    <div className={cn(
      light ? 'fd-skeleton-light' : 'fd-skeleton',
      className
    )} />
  )
}

export function SkeletonProdukCard({ light }: { light?: boolean }) {
  const S = (p: SkeletonProps) => <Skeleton light={light} {...p} />
  return (
    <div>
      <S className="aspect-[4/3] rounded-[2px] mb-3" />
      <S className="h-[18px] w-3/4 mb-2" />
      <S className="h-[13px] w-2/5" />
    </div>
  )
}

export function SkeletonKatalogCard({ light }: { light?: boolean }) {
  const S = (p: SkeletonProps) => <Skeleton light={light} {...p} />
  return (
    <div className="fd-skel-katalog">
      <S className="aspect-[4/3]" />
      <div className="fd-skel-katalog__body">
        <S className="fd-skel-katalog__badge" />
        <S className="fd-skel-katalog__name" />
        <S className="fd-skel-katalog__price" />
      </div>
    </div>
  )
}

export function SkeletonTpCard() {
  return (
    <div className="fd-skel-tp">
      <Skeleton light className="fd-skel-tp__stars" />
      <Skeleton light className="fd-skel-tp__line1" />
      <Skeleton light className="fd-skel-tp__line2" />
      <Skeleton light className="fd-skel-tp__line3" />
      <Skeleton light className="fd-skel-tp__name" />
      <Skeleton light className="fd-skel-tp__role" />
    </div>
  )
}

export function SkeletonPaketCard({ light }: { light?: boolean }) {
  const S = (p: SkeletonProps) => <Skeleton light={light} {...p} />
  return (
    <div className="fd-skel-paket">
      <div className="fd-skel-paket__head">
        <S className="fd-skel-paket__name" />
        <S className="fd-skel-paket__price" />
      </div>
      <div className="fd-skel-paket__body">
        {[100, 92, 80, 88, 75].map((w, i) => (
          <S key={i} className="fd-skel-paket__item" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="fd-skel-paket__foot">
        <S className="fd-skel-paket__btn" />
      </div>
    </div>
  )
}

export function SkeletonStatCard() {
  return (
    <div className="fd-skel-stat">
      <Skeleton className="fd-skel-stat__num" />
      <Skeleton className="fd-skel-stat__label" />
    </div>
  )
}
