const HEIGHTS = [200, 270, 230, 180, 250, 210, 190, 260, 220, 175, 245, 215];

export default function SkeletonGaleriFullGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="fd-skel-galeri-full-grid">
      {Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          className="fd-skel-galeri-full-item fd-skeleton"
          style={{ height: HEIGHTS[i % HEIGHTS.length] }}
        />
      ))}
    </div>
  )
}