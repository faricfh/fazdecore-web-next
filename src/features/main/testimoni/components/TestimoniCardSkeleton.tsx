export default function TestimoniCardSkeleton() {
  return (
    <div className="skeleton-bg flex flex-col overflow-hidden rounded-2xl border border-[#e8dece] animate-pulse">
      <div className="flex items-start justify-between px-6 pt-6">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton-shimmer h-4 w-4 rounded-sm" />
          ))}
        </div>
        <div className="skeleton-shimmer h-8 w-8 rounded-full" />
      </div>

      <div className="flex-1 space-y-2 px-6 py-4">
        <div className="skeleton-shimmer h-3 w-full rounded-lg" />
        <div className="skeleton-shimmer h-3 w-5/6 rounded-lg" />
        <div className="skeleton-shimmer h-3 w-4/6 rounded-lg" />
      </div>

      <div className="mx-6 border-t border-[#f0e8da]" />

      <div className="flex items-center gap-3 px-6 py-4">
        <div className="skeleton-shimmer h-11 w-11 shrink-0 rounded-full" />
        <div className="flex-1 space-y-1.5">
          <div className="skeleton-shimmer h-3.5 w-2/5 rounded-lg" />
          <div className="skeleton-shimmer h-3 w-3/5 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
