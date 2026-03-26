export default function PaketCardSkeleton() {
  return (
    <div className="skeleton-bg flex flex-col overflow-hidden rounded-2xl border border-[#e8dece] animate-pulse">
      <div className="skeleton-shimmer aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col p-5">
        <div className="skeleton-shimmer h-5 w-3/4 rounded-lg" />
        <div className="skeleton-shimmer mt-2 h-4 w-1/3 rounded-lg" />
        <div className="mt-3 space-y-2">
          <div className="skeleton-shimmer h-3 w-full rounded-lg" />
          <div className="skeleton-shimmer h-3 w-5/6 rounded-lg" />
          <div className="skeleton-shimmer h-3 w-4/6 rounded-lg" />
        </div>
        <div className="mt-5 flex gap-3 border-t border-[#f0e8da] pt-4">
          <div className="skeleton-shimmer h-9 flex-1 rounded-full" />
          <div className="skeleton-shimmer h-9 flex-1 rounded-full" />
        </div>
      </div>
    </div>
  );
}
