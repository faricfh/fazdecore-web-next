import { Skeleton } from "@/components/public-ui/Skeleton"
import { CSSProperties } from "react"

interface SkeletonProps {
  className?: string
  light?: boolean
  style?: CSSProperties
}

export default function KatalogCardSkeleton({ light }: { light?: boolean }) {
  const S = (p: SkeletonProps) => <Skeleton light={light} {...p} />
  return (
    <div className="fd-skel-katalog">
      <S className="aspect-[3/4]" />
      <div className="fd-skel-katalog__body">
        <S className="fd-skel-katalog__badge" />
        <S className="fd-skel-katalog__name" />
        <S className="fd-skel-katalog__price" />
      </div>
    </div>
  )
}