import { Skeleton } from "@/components/public-ui/Skeleton"

export default function PaketCardSkeleton() {
  return (
    <div className="fd-paket-detail">
      <Skeleton className="fd-skel-paket-detail__img" />
      <div className="fd-paket-detail__content">
        <Skeleton light className="fd-skel-paket-detail__tag" />
        <Skeleton light className="fd-skel-paket-detail__title" />
        <Skeleton light className="fd-skel-paket-detail__price-label" />
        <Skeleton light className="fd-skel-paket-detail__price" />
        <Skeleton light className="fd-skel-paket-detail__desc-1" />
        <Skeleton light className="fd-skel-paket-detail__desc-2" />
        <Skeleton light className="fd-skel-paket-detail__desc-3" />
        <div className="fd-paket-detail__actions">
          <Skeleton light className="fd-skel-paket-detail__btn-1" />
          <Skeleton light className="fd-skel-paket-detail__btn-2" />
        </div>
      </div>
    </div>
  )
}
