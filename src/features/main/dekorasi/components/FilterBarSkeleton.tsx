import { Skeleton } from "@/components/public-ui/Skeleton";

export default function FilterBarSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="fd-filter-bar">
      {Array(count).fill(0).map((_, i) => (
        <Skeleton
          key={i}
          light
          className="fd-skel-filter-btn"
          style={{ width: `${[60, 90, 75, 80, 65][i % 5]}px` }}
        />
      ))}
    </div>
  )
}