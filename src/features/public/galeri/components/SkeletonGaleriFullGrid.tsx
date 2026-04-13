import { cn } from "@/lib/utils";

export default function SkeletonGaleriFullGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="fd-skel-galeri-full-grid">
      {Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          className={cn(
            'fd-skel-galeri-full-item fd-skeleton',
            i % 7 === 0 && 'fd-skel-galeri-full-item--wide'
          )}
        />
      ))}
    </div>
  )
}