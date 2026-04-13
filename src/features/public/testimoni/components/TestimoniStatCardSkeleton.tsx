import { Skeleton } from "@/components/public-ui/Skeleton";

export default function TestimoniStatCardSkeleton() {
  return (
    <div className="fd-skel-stat">
      <Skeleton className="fd-skel-stat__num" />
      <Skeleton className="fd-skel-stat__label" />
    </div>
  )
}