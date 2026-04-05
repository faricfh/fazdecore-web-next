import { cn } from '@/lib/utils'
import { CSSProperties } from 'react'

interface SkeletonProps {
  className?: string
  light?: boolean
  style?: CSSProperties
}

export function Skeleton({ className, light, style }: SkeletonProps) {
  return (
    <div
      className={cn(
        light ? 'fd-skeleton-light' : 'fd-skeleton',
        className
      )}
      style={style}
    />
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
