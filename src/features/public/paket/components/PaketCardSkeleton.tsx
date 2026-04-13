import { Skeleton } from "@/components/public-ui/Skeleton"
import { CSSProperties } from "react"

interface SkeletonProps {
  className?: string
  light?: boolean
  style?: CSSProperties
}

export default function PaketCardSkeleton({ light }: { light?: boolean }) {
  const S = (p: SkeletonProps) => <Skeleton light={light} {...p} />
  return (
    <div className="fd-skel-paket-card">
      <S className="fd-skel-paket-card__img" />
      <div className="fd-skel-paket-card__body">
        <S className="fd-skel-paket-card__name" />
        <S className="fd-skel-paket-card__desc-1" />
        <S className="fd-skel-paket-card__desc-2" />
        <div className="fd-skel-paket-card__price-wrap">
          <S className="fd-skel-paket-card__price-label" />
          <S className="fd-skel-paket-card__price" />
        </div>
      </div>
      <div className="fd-skel-paket-card__foot">
        <S className="fd-skel-paket-card__btn" />
      </div>
    </div>
  )
}
